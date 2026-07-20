import { createClient } from "@/lib/supabase/server";
import { Dashboard } from "@/components/admin/Dashboard";

export default async function AdminPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: registrations, error } = await supabase
    .from("registrations")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <Dashboard
      initialRegistrations={registrations ?? []}
      loadError={error?.message ?? null}
      userEmail={user?.email ?? ""}
    />
  );
}
