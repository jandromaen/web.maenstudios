import { redirect } from "next/navigation";

/** Los creadores ya no pagan y los planes de marca viven en /talents. */
export default function SuscripcionPage() {
  redirect("/talents#planes");
}
