import { PageHeader } from "@/components/app/page-header";
import { ProfileForm } from "@/components/app/profile-form";
import { getOptionalUser } from "@/lib/http";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await getOptionalUser();
  return (
    <div className="space-y-8">
      <PageHeader eyebrow="Account" title="Settings" description="Your profile. The theme switch is in the header." />
      <ProfileForm initialName={user?.name ?? ""} email={user?.email ?? ""} />
    </div>
  );
}
