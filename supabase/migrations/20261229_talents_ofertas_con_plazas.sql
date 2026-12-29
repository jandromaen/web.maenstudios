-- Maen Talents como plataforma de ofertas con plazas.
--
-- El recorrido: una marca pide «necesito 5 creadores», Maen lo revisa y lo
-- abre, los creadores aprobados se apuntan, Maen preselecciona, la marca elige
-- hasta cubrir las plazas, el creador publica y Maen lo comprueba.
--
-- Cambia el modelo: el creador deja de pagar. Lo que da acceso ahora es que
-- Maen apruebe su ficha.

-- ─────────────────────────────────────────────────────────────────────
-- Equipo de Maen
-- ─────────────────────────────────────────────────────────────────────
create table if not exists equipo (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table equipo enable row level security;
revoke all on equipo from anon, authenticated;
grant select on equipo to authenticated;

/* Solo se lee a uno mismo. Entrar en el equipo se hace desde el panel de
   Supabase, nunca desde la web: no hay politica de insert a proposito. */
drop policy if exists "equipo_se_lee" on equipo;
create policy "equipo_se_lee" on equipo
  for select to authenticated using ((select auth.uid()) = usuario_id);

create or replace function es_equipo() returns boolean
language sql stable security invoker set search_path = ''
as $$ select exists (select 1 from public.equipo e where e.usuario_id = (select auth.uid())); $$;

revoke all on function es_equipo() from public, anon;
grant execute on function es_equipo() to authenticated;

-- ─────────────────────────────────────────────────────────────────────
-- Creadores: aprobacion y condiciones
-- ─────────────────────────────────────────────────────────────────────
alter table creadores
  add column if not exists aprobado_en timestamptz,
  add column if not exists acepta text not null default 'ambas';
alter table creadores drop constraint if exists creadores_acepta_check;
alter table creadores add constraint creadores_acepta_check
  check (acepta in ('intercambio', 'tarifa', 'ambas'));

/* Los que ya estaban publicados se quedan como estaban. */
update creadores set aprobado_en = now()
  where publicado and retirado_en is null and aprobado_en is null;

/* El contacto va aparte: «creadores» es de lectura publica, y un telefono ahi
   acabaria en manos de cualquiera. */
create table if not exists creador_contacto (
  creador_id uuid primary key references creadores (id) on delete cascade,
  email text not null,
  telefono text,
  updated_at timestamptz not null default now()
);
alter table creador_contacto enable row level security;
revoke all on creador_contacto from anon, authenticated;
grant select, insert, update on creador_contacto to authenticated;

alter table marcas add column if not exists email text;
alter table marcas add column if not exists telefono text;

/* RLS decide que filas se tocan, no que columnas. Sin esto, un creador podria
   aprobarse a si mismo con un update desde la consola del navegador. */
create or replace function creadores_protege() returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if current_user not in ('anon', 'authenticated') or public.es_equipo() then
    return new;
  end if;
  if tg_op = 'INSERT' then
    new.aprobado_en := null;
    new.retirado_en := null;
    new.retirado_motivo := null;
    new.oculto_por_impago := false;
  else
    new.aprobado_en := old.aprobado_en;
    new.retirado_en := old.retirado_en;
    new.retirado_motivo := old.retirado_motivo;
    new.oculto_por_impago := old.oculto_por_impago;
  end if;
  return new;
end;
$$;
drop trigger if exists creadores_protege on creadores;
create trigger creadores_protege before insert or update on creadores
  for each row execute function creadores_protege();

drop policy if exists "creadores_lectura_publica" on creadores;
create policy "creadores_lectura_publica" on creadores
  for select to anon, authenticated
  using (publicado and aprobado_en is not null and retirado_en is null);

drop policy if exists "creadores_dueno_crea" on creadores;
create policy "creadores_dueno_crea" on creadores
  for insert to authenticated with check ((select auth.uid()) = id);

drop policy if exists "creadores_dueno_edita" on creadores;
create policy "creadores_dueno_edita" on creadores
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "creadores_equipo" on creadores;
create policy "creadores_equipo" on creadores
  for select to authenticated using ((select public.es_equipo()));
drop policy if exists "creadores_equipo_edita" on creadores;
create policy "creadores_equipo_edita" on creadores
  for update to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));

/* Los trabajos seguian la regla antigua: sin aprobar no se ven. */
drop policy if exists "trabajos_lectura_publica" on creador_trabajos;
create policy "trabajos_lectura_publica" on creador_trabajos
  for select to anon, authenticated
  using (exists (
    select 1 from creadores c
    where c.id = creador_trabajos.creador_id
      and c.publicado and c.aprobado_en is not null and c.retirado_en is null));
drop policy if exists "trabajos_equipo" on creador_trabajos;
create policy "trabajos_equipo" on creador_trabajos
  for select to authenticated using ((select public.es_equipo()));

drop policy if exists "contacto_dueno" on creador_contacto;
create policy "contacto_dueno" on creador_contacto
  for all to authenticated
  using ((select auth.uid()) = creador_id) with check ((select auth.uid()) = creador_id);
drop policy if exists "contacto_equipo" on creador_contacto;
create policy "contacto_equipo" on creador_contacto
  for select to authenticated using ((select public.es_equipo()));

drop policy if exists "marcas_equipo" on marcas;
create policy "marcas_equipo" on marcas
  for select to authenticated using ((select public.es_equipo()));

/* Aprobado y sin retirar: la llave de las ofertas. */
create or replace function creador_aprobado() returns boolean
language sql stable security invoker set search_path = ''
as $$
  select exists (select 1 from public.creadores c
    where c.id = (select auth.uid()) and c.aprobado_en is not null and c.retirado_en is null);
$$;
revoke all on function creador_aprobado() from public, anon;
grant execute on function creador_aprobado() to authenticated;

-- ─────────────────────────────────────────────────────────────────────
-- Ofertas
-- ─────────────────────────────────────────────────────────────────────
alter table anuncios alter column marca_id drop not null;
alter table anuncios
  /* El nombre va en la oferta: la tabla marcas solo la lee su dueno, y Maen
     publica tambien para marcas que no tienen cuenta. */
  add column if not exists marca_nombre text,
  add column if not exists plazas integer not null default 5,
  add column if not exists plazas_cubiertas integer not null default 0,
  add column if not exists tipo text not null default 'intercambio',
  add column if not exists ofrece text,
  add column if not exists pide text,
  add column if not exists seguidores_min integer;

update anuncios a set marca_nombre = m.empresa
  from marcas m where m.id = a.marca_id and a.marca_nombre is null;

alter table anuncios drop constraint if exists anuncios_estado_check;
alter table anuncios add constraint anuncios_estado_check
  check (estado in ('en_revision', 'abierto', 'cerrado'));
alter table anuncios alter column estado set default 'en_revision';
alter table anuncios drop constraint if exists anuncios_plazas_check;
alter table anuncios add constraint anuncios_plazas_check check (plazas between 1 and 100);
alter table anuncios drop constraint if exists anuncios_tipo_check;
alter table anuncios add constraint anuncios_tipo_check check (tipo in ('intercambio', 'pagada'));
alter table anuncios drop constraint if exists anuncios_de_alguien_check;
alter table anuncios add constraint anuncios_de_alguien_check
  check (marca_id is not null or marca_nombre is not null);

create or replace function anuncios_protege() returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if current_user not in ('anon', 'authenticated') then return new; end if;
  if tg_op = 'INSERT' then new.plazas_cubiertas := 0;
  else new.plazas_cubiertas := old.plazas_cubiertas; end if;
  if public.es_equipo() then return new; end if;

  if tg_op = 'INSERT' then
    /* Una marca pide; quien abre la oferta es Maen. */
    new.estado := 'en_revision';
  elsif old.estado = 'en_revision' then
    if new.estado = 'abierto' then
      raise exception 'La oferta la abre Maen cuando la revisa.' using errcode = '42501';
    end if;
  elsif new.estado = 'cerrado' then
    /* Abierta, la marca solo puede cerrarla: cambiar las condiciones con gente
       ya apuntada seria cambiarles el trato. */
    new := old;
    new.estado := 'cerrado';
  else
    raise exception 'Una oferta publicada no se puede cambiar.' using errcode = '42501';
  end if;
  new.marca_nombre := (select m.empresa from public.marcas m where m.id = new.marca_id);
  return new;
end;
$$;
drop trigger if exists anuncios_protege on anuncios;
create trigger anuncios_protege before insert or update on anuncios
  for each row execute function anuncios_protege();

drop policy if exists "anuncios_para_suscritos" on anuncios;
drop policy if exists "anuncios_para_aprobados" on anuncios;
create policy "anuncios_para_aprobados" on anuncios
  for select to authenticated
  using (estado in ('abierto', 'cerrado') and (select public.creador_aprobado()));

drop policy if exists "anuncios_marca_publica" on anuncios;
create policy "anuncios_marca_publica" on anuncios
  for insert to authenticated with check ((select auth.uid()) = marca_id);

drop policy if exists "anuncios_equipo" on anuncios;
create policy "anuncios_equipo" on anuncios
  for all to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));

-- ─────────────────────────────────────────────────────────────────────
-- Candidaturas
-- ─────────────────────────────────────────────────────────────────────
alter table candidaturas add column if not exists enlace_publicado text;
alter table candidaturas add column if not exists updated_at timestamptz not null default now();
alter table candidaturas drop constraint if exists candidaturas_estado_check;
update candidaturas set estado = 'enviada' where estado = 'vista';
/* «descartada» la pone Maen y la marca no la ve; «rechazada» la pone la marca. */
alter table candidaturas add constraint candidaturas_estado_check
  check (estado in ('enviada', 'preseleccionada', 'aceptada', 'publicada',
                    'verificada', 'descartada', 'rechazada', 'retirada'));

create or replace function candidaturas_protege() returns trigger
language plpgsql security invoker set search_path = ''
as $$
declare
  yo uuid := (select auth.uid());
  destino text := new.estado;
  enlace text := new.enlace_publicado;
begin
  if current_user not in ('anon', 'authenticated') then return new; end if;
  if tg_op = 'INSERT' then
    new.estado := 'enviada';
    new.enlace_publicado := null;
    return new;
  end if;

  new := old;
  new.estado := destino;
  new.updated_at := now();
  if public.es_equipo() then
    new.enlace_publicado := enlace;
    return new;
  end if;

  if old.creador_id = yo then
    if old.estado in ('enviada', 'preseleccionada') and destino = 'retirada' then return new; end if;
    if old.estado in ('aceptada', 'publicada') and destino = 'publicada' and enlace ~ '^https://' then
      new.enlace_publicado := enlace;
      return new;
    end if;
  elsif old.estado = 'preseleccionada' and destino in ('aceptada', 'rechazada') then
    return new; -- RLS ya ha comprobado que es la marca de la oferta
  end if;
  raise exception 'Ese cambio no esta permitido.' using errcode = '42501';
end;
$$;
drop trigger if exists candidaturas_protege on candidaturas;
create trigger candidaturas_protege before insert or update on candidaturas
  for each row execute function candidaturas_protege();

/* Lleva la cuenta de plazas y no deja pasarse. Es SECURITY DEFINER porque quien
   acepta no puede escribir ese contador; al ser funcion de trigger no se puede
   llamar desde la API. El «for update» pone en fila dos aceptaciones a la vez. */
create or replace function candidaturas_cuenta_plazas() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare maximo integer; ocupadas integer;
begin
  select a.plazas into maximo from public.anuncios a where a.id = new.anuncio_id for update;
  select count(*) into ocupadas from public.candidaturas c
    where c.anuncio_id = new.anuncio_id and c.estado in ('aceptada', 'publicada', 'verificada');
  if new.estado = 'aceptada' and old.estado <> 'aceptada' and ocupadas > maximo then
    raise exception 'Ya estan cubiertas todas las plazas.' using errcode = 'P0001';
  end if;
  update public.anuncios set plazas_cubiertas = ocupadas where id = new.anuncio_id;
  return null;
end;
$$;
revoke all on function candidaturas_cuenta_plazas() from public, anon, authenticated;
drop trigger if exists candidaturas_cuenta_plazas on candidaturas;
create trigger candidaturas_cuenta_plazas after update on candidaturas
  for each row when (old.estado is distinct from new.estado)
  execute function candidaturas_cuenta_plazas();

drop policy if exists "candidaturas_creador_aplica" on candidaturas;
create policy "candidaturas_creador_aplica" on candidaturas
  for insert to authenticated
  with check (
    (select auth.uid()) = creador_id
    and (select public.creador_aprobado())
    and exists (select 1 from public.anuncios a
      where a.id = candidaturas.anuncio_id and a.estado = 'abierto'
        and a.plazas_cubiertas < a.plazas));
drop policy if exists "candidaturas_creador_actualiza" on candidaturas;
create policy "candidaturas_creador_actualiza" on candidaturas
  for update to authenticated
  using ((select auth.uid()) = creador_id) with check ((select auth.uid()) = creador_id);

/* La marca solo ve lo que Maen ya ha filtrado. */
drop policy if exists "candidaturas_marca_lee" on candidaturas;
create policy "candidaturas_marca_lee" on candidaturas
  for select to authenticated
  using (
    estado in ('preseleccionada', 'aceptada', 'publicada', 'verificada', 'rechazada')
    and exists (select 1 from public.anuncios a
      where a.id = candidaturas.anuncio_id and a.marca_id = (select auth.uid())));

drop policy if exists "candidaturas_equipo" on candidaturas;
create policy "candidaturas_equipo" on candidaturas
  for select to authenticated using ((select public.es_equipo()));
drop policy if exists "candidaturas_equipo_edita" on candidaturas;
create policy "candidaturas_equipo_edita" on candidaturas
  for update to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));

-- ─────────────────────────────────────────────────────────────────────
-- Quien es del equipo
-- ─────────────────────────────────────────────────────────────────────
/* Hace falta tener cuenta en /talents/acceso con ese correo y haberla
   confirmado. Para sumar a alguien, se repite con su correo. */
insert into equipo (usuario_id)
  select id from auth.users
  where lower(email) = 'jandro@maenstudios.com' and email_confirmed_at is not null
on conflict do nothing;
