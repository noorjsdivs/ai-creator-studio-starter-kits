"use client";

import { Loader2 } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { useSessionActions } from "@/stores/session-provider";

/** Change the display name. Better Auth updates the user; the session store updates the header at once. */
export function ProfileForm({ initialName, email }: { initialName: string; email: string }) {
  const { patchUser } = useSessionActions();
  const [name, setName] = useState(initialName);
  const [pending, setPending] = useState(false);

  async function save(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2) return toast.error("Enter at least two characters.");
    setPending(true);
    const result = await authClient.updateUser({ name: name.trim() });
    setPending(false);
    if (result.error) return toast.error(result.error.message || "Could not save your name.");
    patchUser({ name: name.trim() });
    toast.success("Saved");
  }

  return (
    <form onSubmit={save} className="grid gap-6 border-2 border-foreground p-5 sm:grid-cols-[220px_1fr]">
      <div>
        <h2 className="font-display text-xl uppercase">Profile</h2>
        <p className="text-sm text-muted-foreground">How you appear across the app.</p>
      </div>
      <div className="grid max-w-xl gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" value={name} onChange={(event) => setName(event.target.value)} className="rounded-none border-2 border-foreground" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" value={email} disabled className="rounded-none border-2 border-foreground" />
        </div>
        <Button type="submit" className="w-fit" disabled={pending}>
          {pending ? <Loader2 className="animate-spin" /> : null} Save changes
        </Button>
      </div>
    </form>
  );
}
