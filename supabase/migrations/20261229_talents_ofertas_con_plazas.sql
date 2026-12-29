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
/* Los que ya estaban publicados se quedan como estaban. Va atado a la creacion
   de la columna para que repetir este archivo no apruebe a los pendientes. */
do $$ begin
  if not exists (select 1 from information_schema.columns
      where table_schema = 'public' and table_name = 'creadores' and column_name = 'aprobado_en') then
    alter table public.creadores add column aprobado_en timestamptz;
    update public.creadores set aprobado_en = now() where publicado and retirado_en is null;
  end if;
end $$;
alter table creadores add column if not exists acepta text not null default 'ambas';
alter table creadores drop constraint if exists creadores_acepta_check;
alter table creadores add constraint creadores_acepta_check
  check (acepta in ('intercambio', 'tarifa', 'ambas'));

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
  add column if not exists seguidores_min integer,
  /* Las de prueba las crea Maen para ensayar y solo las ve Maen. */
  add column if not exists prueba boolean not null default false;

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
  if public.es_equipo() then
    /* Quien es de Maen y pide como marca esta ensayando: que no le llegue a
       creadores de verdad. */
    if new.marca_id = (select auth.uid()) then
      new.prueba := true;
      new.marca_nombre := (select m.empresa from public.marcas m where m.id = new.marca_id);
      if tg_op = 'INSERT' then new.estado := 'en_revision'; end if;
    end if;
    return new;
  end if;
  new.prueba := case when tg_op = 'INSERT' then false else old.prueba end;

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
  using (estado in ('abierto', 'cerrado') and not prueba and (select public.creador_aprobado()));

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
                    'verificada', 'incumplida', 'descartada', 'rechazada', 'retirada'));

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
    estado in ('preseleccionada', 'aceptada', 'publicada', 'verificada', 'incumplida', 'rechazada')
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
-- Valoraciones e incidencias
-- ─────────────────────────────────────────────────────────────────────
/* Cada parte valora a la otra una vez por colaboracion. Una valoracion con
   incidencia (planton, oferta que no era lo prometido) no cuenta hasta que
   Maen la revisa: es una acusacion, y la otra parte tiene derecho a responder
   antes de que le pese. */
create table if not exists valoraciones (
  id uuid primary key default gen_random_uuid(),
  candidatura_id uuid not null references candidaturas (id) on delete cascade,
  autor text not null check (autor in ('marca', 'creador')),
  creador_id uuid not null references creadores (id) on delete cascade,
  /* El id de la marca o, si no tiene cuenta, su nombre en minusculas. */
  marca_clave text not null,
  estrellas integer not null check (estrellas between 1 and 5),
  incidencia text check (incidencia in ('no_se_presento', 'cancelo_tarde', 'no_publico',
                                        'oferta_incumplida', 'mal_trato', 'otra')),
  comentario text check (char_length(comentario) <= 1000),
  respuesta text check (char_length(respuesta) <= 1000),
  estado text not null default 'pendiente' check (estado in ('pendiente', 'valida', 'anulada')),
  created_at timestamptz not null default now(),
  unique (candidatura_id, autor),
  /* Acusar exige contar que paso. */
  check (incidencia is null or char_length(trim(comentario)) >= 10)
);
create index if not exists valoraciones_creador_idx on valoraciones (creador_id);
create index if not exists valoraciones_marca_idx on valoraciones (marca_clave);
alter table valoraciones enable row level security;
revoke all on valoraciones from anon, authenticated;
grant select, insert, update on valoraciones to authenticated;

/* Solo totales, y aparte: «creadores» es publica y esto no debe serlo. */
create table if not exists reputacion (
  tipo text not null check (tipo in ('creador', 'marca')),
  clave text not null,
  media numeric(2,1),
  total integer not null default 0,
  incidencias integer not null default 0,
  primary key (tipo, clave)
);
alter table reputacion enable row level security;
revoke all on reputacion from anon, authenticated;
grant select on reputacion to authenticated;

create or replace function valoraciones_protege() returns trigger
language plpgsql security invoker set search_path = ''
as $$
declare
  yo uuid := (select auth.uid());
  equipo boolean;
  c record;
  nueva_respuesta text := new.respuesta;
  nuevo_estado text := new.estado;
begin
  if current_user not in ('anon', 'authenticated') then return new; end if;
  equipo := public.es_equipo();

  if tg_op = 'INSERT' then
    /* RLS manda tambien aqui: quien no ve la candidatura no puede valorarla. */
    select k.creador_id, k.estado, a.marca_id, a.marca_nombre into c
      from public.candidaturas k join public.anuncios a on a.id = k.anuncio_id
      where k.id = new.candidatura_id;
    if c is null or c.estado not in ('aceptada', 'publicada', 'verificada', 'incumplida') then
      raise exception 'Solo se valoran colaboraciones acordadas.' using errcode = '42501';
    end if;
    if not ((new.autor = 'creador' and c.creador_id = yo)
         or (new.autor = 'marca' and (c.marca_id = yo or (equipo and c.marca_id is null)))) then
      raise exception 'No puedes valorar en nombre de otro.' using errcode = '42501';
    end if;
    new.creador_id := c.creador_id;
    new.marca_clave := coalesce(c.marca_id::text, lower(trim(c.marca_nombre)));
    new.respuesta := null;
    new.estado := case when new.incidencia is null then 'valida' else 'pendiente' end;
    return new;
  end if;

  new := old;
  if equipo then new.estado := nuevo_estado; end if;
  if nueva_respuesta is not null and old.respuesta is null
    and ((old.autor = 'marca' and old.creador_id = yo)
      or (old.autor = 'creador' and old.marca_clave = yo::text)) then
    new.respuesta := nueva_respuesta;
  elsif not equipo then
    raise exception 'Ese cambio no esta permitido.' using errcode = '42501';
  end if;
  return new;
end;
$$;
drop trigger if exists valoraciones_protege on valoraciones;
create trigger valoraciones_protege before insert or update on valoraciones
  for each row execute function valoraciones_protege();

create or replace function valoraciones_suma() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  t text := case when new.autor = 'marca' then 'creador' else 'marca' end;
  k text := case when new.autor = 'marca' then new.creador_id::text else new.marca_clave end;
begin
  insert into public.reputacion (tipo, clave, media, total, incidencias)
    select t, k, round(avg(v.estrellas), 1), count(*), count(v.incidencia)
      from public.valoraciones v
      where v.estado = 'valida' and v.autor = new.autor
        and (case when new.autor = 'marca' then v.creador_id::text else v.marca_clave end) = k
  on conflict (tipo, clave) do update
    set media = excluded.media, total = excluded.total, incidencias = excluded.incidencias;
  return null;
end;
$$;
revoke all on function valoraciones_suma() from public, anon, authenticated;
drop trigger if exists valoraciones_suma on valoraciones;
create trigger valoraciones_suma after insert or update on valoraciones
  for each row execute function valoraciones_suma();

/* La leen quien la escribe, a quien le afecta y Maen. */
drop policy if exists "valoraciones_partes" on valoraciones;
create policy "valoraciones_partes" on valoraciones
  for select to authenticated
  using (creador_id = (select auth.uid()) or marca_clave = (select auth.uid())::text
         or (select public.es_equipo()));
drop policy if exists "valoraciones_crea" on valoraciones;
create policy "valoraciones_crea" on valoraciones
  for insert to authenticated
  with check (creador_id = (select auth.uid()) or marca_clave = (select auth.uid())::text
              or (select public.es_equipo()));
drop policy if exists "valoraciones_actualiza" on valoraciones;
create policy "valoraciones_actualiza" on valoraciones
  for update to authenticated
  using (creador_id = (select auth.uid()) or marca_clave = (select auth.uid())::text
         or (select public.es_equipo()))
  with check (true);

/* Del creador: el mismo, Maen y las marcas a las que se le ha propuesto (las
   candidaturas que cada uno ve ya las recorta RLS). De la marca: los creadores
   aprobados, que son quienes deciden si apuntarse. */
drop policy if exists "reputacion_lee" on reputacion;
create policy "reputacion_lee" on reputacion
  for select to authenticated
  using (
    clave = (select auth.uid())::text
    or (select public.es_equipo())
    or (tipo = 'marca' and (select public.creador_aprobado()))
    or (tipo = 'creador' and exists (
      select 1 from public.candidaturas c where c.creador_id::text = reputacion.clave)));

-- ─────────────────────────────────────────────────────────────────────
-- Portfolio dentro de la web
-- ─────────────────────────────────────────────────────────────────────
/* «url» guarda la ruta en el bucket cuando la pieza esta subida (foto, video)
   y la direccion publica cuando es un reel de Instagram o TikTok (enlace). */
alter table creador_trabajos add column if not exists miniatura text;
alter table creador_trabajos drop constraint if exists creador_trabajos_tipo_check;
alter table creador_trabajos add constraint creador_trabajos_tipo_check
  check (tipo in ('enlace', 'video', 'foto'));

create or replace function trabajos_tope() returns trigger
language plpgsql security invoker set search_path = ''
as $$
begin
  if (select count(*) from public.creador_trabajos t where t.creador_id = new.creador_id) >= 12 then
    raise exception 'El portfolio admite 12 piezas.' using errcode = 'P0001';
  end if;
  return new;
end;
$$;
drop trigger if exists trabajos_tope on creador_trabajos;
create trigger trabajos_tope before insert on creador_trabajos
  for each row execute function trabajos_tope();

/* Maen puede montar el portfolio de un creador que se lo pida. */
drop policy if exists "trabajos_equipo" on creador_trabajos;
create policy "trabajos_equipo" on creador_trabajos
  for all to authenticated
  using ((select public.es_equipo())) with check ((select public.es_equipo()));

update storage.buckets set file_size_limit = 52428800 where id = 'talents';
drop policy if exists "talents_equipo" on storage.objects;
create policy "talents_equipo" on storage.objects
  for all to authenticated
  using (bucket_id = 'talents' and (select public.es_equipo()))
  with check (bucket_id = 'talents' and (select public.es_equipo()));

-- ─────────────────────────────────────────────────────────────────────
-- Evento de prueba
-- ─────────────────────────────────────────────────────────────────────
/* Monta un ensayo completo con la cuenta de quien lo pide, que hace a la vez de
   creador y de marca. SECURITY DEFINER porque escribe estados que por la via
   normal llegan paso a paso; por eso lo primero es comprobar quien llama. */
create or replace function prueba_borra() returns void
language plpgsql security definer set search_path = ''
as $$
declare yo uuid := (select auth.uid());
begin
  if yo is null or not exists (select 1 from public.equipo e where e.usuario_id = yo) then
    raise exception 'Solo Maen.' using errcode = '42501';
  end if;
  delete from public.anuncios where prueba and marca_id = yo;
  delete from auth.users u where u.email like 'prueba-%@talents.invalid'
    and u.id in (select md5(yo::text || n)::uuid from generate_series(1, 3) n);
  delete from public.reputacion where clave = yo::text
    or clave in (select md5(yo::text || n)::uuid::text from generate_series(1, 3) n);
end;
$$;

create or replace function prueba_crea() returns void
language plpgsql security definer set search_path = ''
as $$
declare
  yo uuid := (select auth.uid());
  marca text;
  a uuid;
  c uuid;
  cena uuid;
  extra record;
begin
  perform public.prueba_borra(); -- comprueba tambien que es de Maen
  insert into public.marcas (id, empresa) values (yo, 'Marca de prueba') on conflict (id) do nothing;
  select m.empresa into marca from public.marcas m where m.id = yo;
  /* Sin publicar: no sale en el catalogo. */
  insert into public.creadores (id, slug, nombre, apellido, ciudad, bio, seguidores, publicado, aprobado_en)
    values (yo, 'prueba-' || left(yo::text, 8), 'Creador', 'de prueba', 'Barcelona', 'Ficha para probar la web.', 5000, false, now())
    on conflict (id) do update set aprobado_en = coalesce(public.creadores.aprobado_en, now());

  insert into public.anuncios (marca_id, marca_nombre, prueba, titulo, descripcion, ciudad, plazas, tipo, ofrece, pide, plazo, estado)
    values (yo, marca, true, 'Evento de prueba: cena de apertura', 'Buscamos creadores para la noche de apertura. Apúntate para probar cómo funciona.',
            'Barcelona', 5, 'intercambio', 'Cena para dos', '1 Reel y 3 stories', current_date + 14, 'abierto') returning id into cena;

  insert into public.anuncios (marca_id, marca_nombre, prueba, titulo, descripcion, ciudad, plazas, tipo, ofrece, pide, estado)
    values (yo, marca, true, 'Evento de prueba: brunch del domingo', 'Maen ya ha preseleccionado. Falta que la marca elija.',
            'Barcelona', 3, 'intercambio', 'Brunch para dos', '1 Reel', 'abierto') returning id into a;
  insert into public.candidaturas (anuncio_id, creador_id, mensaje, estado)
    values (a, yo, 'Me encantaría ir.', 'preseleccionada');

  /* Tres creadores ficticios para que la marca tenga entre quien elegir. Sin
     contrasena ni identidad no se puede entrar con ellos, y .invalid no existe
     como dominio: no les puede llegar ningun correo. */
  for extra in select * from (values
      (1, 'Ana', 'Barcelona', 8200, 'Recetas y restaurantes en Reels cortos.', 'Vivo al lado y me encaja la fecha.'),
      (2, 'Marcos', 'Barcelona', 15400, 'Planes por la ciudad, siempre a cámara.', 'Haría un reel de la noche completa.'),
      (3, 'Laia', 'Girona', 3100, 'Fotografía de producto y mesa.', 'Puedo entregar también fotos.')
    ) as t (n, nombre, ciudad, seguidores, bio, mensaje)
  loop
    c := md5(yo::text || extra.n)::uuid;
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, raw_app_meta_data, raw_user_meta_data,
        created_at, updated_at, confirmation_token, recovery_token, email_change_token_new, email_change)
      values ('00000000-0000-0000-0000-000000000000', c, 'authenticated', 'authenticated',
        'prueba-' || left(yo::text, 8) || '-' || extra.n || '@talents.invalid', '', '{}', '{}', now(), now(), '', '', '', '');
    insert into public.creadores (id, slug, nombre, apellido, ciudad, bio, seguidores, publicado, aprobado_en)
      values (c, 'prueba-' || left(c::text, 8), extra.nombre, '(ficticio)', extra.ciudad, extra.bio, extra.seguidores, false, now());
    insert into public.candidaturas (anuncio_id, creador_id, mensaje, estado) values
      (a, c, extra.mensaje, 'preseleccionada'), (cena, c, extra.mensaje, 'enviada');
  end loop;

  insert into public.anuncios (marca_id, marca_nombre, prueba, titulo, descripcion, ciudad, plazas, plazas_cubiertas, tipo, ofrece, pide, estado)
    values (yo, marca, true, 'Evento de prueba: cata de vinos', 'Colaboración terminada y valorada por las dos partes.',
            'Madrid', 1, 1, 'intercambio', 'Cata para dos', '1 Reel', 'cerrado') returning id into a;
  insert into public.candidaturas (anuncio_id, creador_id, estado) values (a, yo, 'verificada') returning id into c;
  insert into public.valoraciones (candidatura_id, autor, creador_id, marca_clave, estrellas, comentario, estado) values
    (c, 'marca', yo, yo::text, 5, 'Puntual y el vídeo quedó genial.', 'valida'),
    (c, 'creador', yo, yo::text, 4, 'Muy buen trato y todo como decía la oferta.', 'valida');

  insert into public.anuncios (marca_id, marca_nombre, prueba, titulo, descripcion, ciudad, plazas, tipo, ofrece, pide, estado)
    values (yo, marca, true, 'Evento de prueba: taller con incidencia', 'La marca ha avisado de un plantón.',
            'Madrid', 1, 'intercambio', 'Taller de cocina', '3 stories', 'cerrado') returning id into a;
  insert into public.candidaturas (anuncio_id, creador_id, estado) values (a, yo, 'incumplida') returning id into c;
  insert into public.valoraciones (candidatura_id, autor, creador_id, marca_clave, estrellas, incidencia, comentario, estado)
    values (c, 'marca', yo, yo::text, 1, 'no_se_presento', 'Teníamos su plaza guardada y no vino ni avisó.', 'pendiente');
end;
$$;
revoke all on function prueba_borra() from public, anon;
revoke all on function prueba_crea() from public, anon;
grant execute on function prueba_borra() to authenticated;
grant execute on function prueba_crea() to authenticated;

-- ─────────────────────────────────────────────────────────────────────
-- Quien es del equipo
-- ─────────────────────────────────────────────────────────────────────
/* Hace falta tener cuenta en /talents/acceso con ese correo y haberla
   confirmado. Para sumar a alguien, se repite con su correo. */
insert into equipo (usuario_id)
  select id from auth.users
  where lower(email) = 'jandro@maenstudios.com' and email_confirmed_at is not null
on conflict do nothing;
