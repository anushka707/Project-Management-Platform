import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Save } from "lucide-react";
import { useForm } from "react-hook-form";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { authService } from "../services/auth";
import type { User } from "../types";

export function ProfilePage() {
  const { user } = useAuth();
  const { notify } = useToast();
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm<Partial<User>>({ defaultValues: user ?? undefined });

  const mutation = useMutation({
    mutationFn: authService.updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["profile"] });
      notify({ title: "Profile updated", tone: "success" });
    },
  });

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold">User Profile</h2>
        <p className="text-sm text-slate-500">Update the personal details shown across your workspace.</p>
      </div>
      <Card className="p-6">
        <form className="space-y-4" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 place-items-center rounded-lg bg-mint text-xl font-black text-white">{user?.name?.[0] ?? "U"}</div>
            <div>
              <p className="font-semibold">{user?.email}</p>
              <p className="text-sm text-slate-500">Member since {user ? new Date(user.created_at).toLocaleDateString() : ""}</p>
            </div>
          </div>
          <label className="block text-sm font-medium">
            Name
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("name")} />
          </label>
          <label className="block text-sm font-medium">
            Role
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("role")} />
          </label>
          <label className="block text-sm font-medium">
            Avatar URL
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("avatar_url")} />
          </label>
          <Button disabled={mutation.isPending}>
            <Save size={18} /> Save profile
          </Button>
        </form>
      </Card>
    </div>
  );
}

