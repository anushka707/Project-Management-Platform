import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { FolderPlus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { Skeleton } from "../components/Skeleton";
import { useToast } from "../context/ToastContext";
import { projectService, type ProjectPayload } from "../services/projects";

export function ProjectsPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [open, setOpen] = useState(false);
  const { data: projects, isLoading } = useQuery({ queryKey: ["projects"], queryFn: projectService.list });
  const { data: workspaces } = useQuery({ queryKey: ["workspaces"], queryFn: projectService.workspaces });
  const { register, handleSubmit, reset } = useForm<ProjectPayload>();

  const createMutation = useMutation({
    mutationFn: projectService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      notify({ title: "Project created", tone: "success" });
      reset();
      setOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: projectService.remove,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      notify({ title: "Project deleted", tone: "info" });
    },
  });

  const defaultWorkspace = workspaces?.[0]?.id;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-sm text-slate-500">Create portfolio containers for boards, tasks, priorities, and milestones.</p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <FolderPlus size={18} /> New project
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {isLoading && [1, 2, 3].map((item) => <Skeleton key={item} className="h-44" />)}
        {projects?.map((project) => (
          <Card key={project.id} className="p-5">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <div className="mb-3 h-2 w-16 rounded-full" style={{ background: project.color }} />
                <h3 className="text-lg font-bold">{project.name}</h3>
                <p className="text-sm font-semibold text-slate-500">{project.key}</p>
              </div>
              <Button variant="ghost" aria-label="Delete project" className="h-9 w-9 px-0" onClick={() => deleteMutation.mutate(project.id)}>
                <Trash2 size={16} />
              </Button>
            </div>
            <p className="line-clamp-3 min-h-16 text-sm text-slate-500">{project.description || "No description yet."}</p>
            <p className="mt-4 text-xs text-slate-400">Updated {new Date(project.updated_at).toLocaleDateString()}</p>
          </Card>
        ))}
        {!isLoading && projects?.length === 0 && (
          <Card className="p-8 text-center md:col-span-2 xl:col-span-3">
            <p className="font-semibold">No projects yet</p>
            <p className="mt-2 text-sm text-slate-500">Create your first project to unlock task planning and boards.</p>
          </Card>
        )}
      </div>

      <Modal title="Create project" open={open} onClose={() => setOpen(false)}>
        <form
          className="space-y-4"
          onSubmit={handleSubmit((values) =>
            createMutation.mutate({
              ...values,
              workspace_id: values.workspace_id || defaultWorkspace || "",
              color: values.color || "#2563eb",
            }),
          )}
        >
          <input type="hidden" value={defaultWorkspace ?? ""} {...register("workspace_id")} />
          <label className="block text-sm font-medium">
            Name
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("name", { required: true })} />
          </label>
          <label className="block text-sm font-medium">
            Key
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 uppercase dark:border-slate-800 dark:bg-slate-900" maxLength={12} {...register("key", { required: true })} />
          </label>
          <label className="block text-sm font-medium">
            Description
            <textarea className="mt-2 min-h-24 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("description")} />
          </label>
          <label className="block text-sm font-medium">
            Color
            <input type="color" className="mt-2 h-11 w-20 rounded-md border border-slate-200 dark:border-slate-800" defaultValue="#2563eb" {...register("color")} />
          </label>
          <Button disabled={createMutation.isPending}>Create project</Button>
        </form>
      </Modal>
    </div>
  );
}

