import { DragDropContext, Draggable, Droppable, type DropResult } from "@hello-pangea/dnd";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CalendarDays, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Modal } from "../components/Modal";
import { Skeleton } from "../components/Skeleton";
import { useToast } from "../context/ToastContext";
import { projectService } from "../services/projects";
import { taskService, type TaskPayload } from "../services/tasks";
import type { Task, TaskStatus } from "../types";
import { cn } from "../utils/cn";

const columns: Array<{ id: TaskStatus; title: string }> = [
  { id: "todo", title: "Backlog" },
  { id: "in_progress", title: "In Progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];

const priorityClasses = {
  low: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200",
  medium: "bg-blue-50 text-brand dark:bg-blue-950/40 dark:text-blue-200",
  high: "bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-200",
  urgent: "bg-red-50 text-coral dark:bg-red-950/40 dark:text-red-200",
};

export function BoardPage() {
  const queryClient = useQueryClient();
  const { notify } = useToast();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const { data: projects } = useQuery({ queryKey: ["projects"], queryFn: projectService.list });
  const { data: tasks, isLoading } = useQuery({ queryKey: ["tasks", search], queryFn: () => taskService.list({ search }) });
  const { register, handleSubmit, reset } = useForm<TaskPayload>();

  const grouped = useMemo(
    () =>
      columns.reduce<Record<TaskStatus, Task[]>>(
        (acc, column) => {
          acc[column.id] = tasks?.filter((task) => task.status === column.id) ?? [];
          return acc;
        },
        { todo: [], in_progress: [], review: [], done: [] },
      ),
    [tasks],
  );

  const createMutation = useMutation({
    mutationFn: taskService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      notify({ title: "Task created", tone: "success" });
      reset();
      setOpen(false);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: TaskStatus }) => taskService.update(id, { status }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const nextStatus = result.destination.droppableId as TaskStatus;
    const taskId = result.draggableId;
    updateMutation.mutate({ id: taskId, status: nextStatus });
  };

  const firstProjectId = projects?.[0]?.id;

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold">Kanban Board</h2>
          <p className="text-sm text-slate-500">Drag tasks between statuses and keep delivery work moving.</p>
        </div>
        <Button onClick={() => setOpen(true)} disabled={!firstProjectId}>
          <Plus size={18} /> New task
        </Button>
      </div>

      <div className="flex flex-col gap-3 md:flex-row">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search tasks"
          className="min-h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900 md:max-w-sm"
        />
        <select className="min-h-10 rounded-md border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
          <option>All priorities</option>
          <option>Urgent</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
      </div>

      {isLoading ? (
        <div className="grid gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((item) => <Skeleton key={item} className="h-96" />)}
        </div>
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="grid items-start gap-4 xl:grid-cols-4">
            {columns.map((column) => (
              <Droppable droppableId={column.id} key={column.id}>
                {(provided, snapshot) => (
                  <section
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={cn(
                      "min-h-[420px] rounded-lg border border-slate-200 bg-slate-100/70 p-3 dark:border-slate-800 dark:bg-slate-900",
                      snapshot.isDraggingOver && "ring-2 ring-brand",
                    )}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <h3 className="font-semibold">{column.title}</h3>
                      <span className="rounded-md bg-white px-2 py-1 text-xs font-semibold dark:bg-slate-950">{grouped[column.id].length}</span>
                    </div>
                    <div className="space-y-3">
                      {grouped[column.id].map((task, index) => (
                        <Draggable draggableId={task.id} index={index} key={task.id}>
                          {(dragProvided) => (
                            <Card
                              ref={dragProvided.innerRef}
                              {...dragProvided.draggableProps}
                              {...dragProvided.dragHandleProps}
                              className="p-4"
                            >
                              <div className="mb-3 flex items-center justify-between gap-2">
                                <span className={cn("rounded-md px-2 py-1 text-xs font-bold capitalize", priorityClasses[task.priority])}>{task.priority}</span>
                                {task.due_date && (
                                  <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                                    <CalendarDays size={14} /> {new Date(task.due_date).toLocaleDateString()}
                                  </span>
                                )}
                              </div>
                              <h4 className="font-semibold">{task.title}</h4>
                              <p className="mt-2 line-clamp-2 text-sm text-slate-500">{task.description || "No description."}</p>
                              <div className="mt-3 flex flex-wrap gap-1">
                                {task.labels.map((label) => (
                                  <span key={label} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">{label}</span>
                                ))}
                              </div>
                            </Card>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </section>
                )}
              </Droppable>
            ))}
          </div>
        </DragDropContext>
      )}

      <Modal title="Create task" open={open} onClose={() => setOpen(false)}>
        <form
          className="space-y-4"
          onSubmit={handleSubmit((values) =>
            createMutation.mutate({
              ...values,
              project_id: values.project_id || firstProjectId || "",
              labels: typeof values.labels === "string" ? String(values.labels).split(",").map((label) => label.trim()).filter(Boolean) : values.labels,
            }),
          )}
        >
          <label className="block text-sm font-medium">
            Project
            <select className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("project_id", { required: true })}>
              {projects?.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium">
            Title
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("title", { required: true })} />
          </label>
          <label className="block text-sm font-medium">
            Description
            <textarea className="mt-2 min-h-24 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("description")} />
          </label>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="block text-sm font-medium">
              Priority
              <select className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" defaultValue="medium" {...register("priority")}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
            <label className="block text-sm font-medium">
              Status
              <select className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" defaultValue="todo" {...register("status")}>
                {columns.map((column) => <option key={column.id} value={column.id}>{column.title}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium">
              Due date
              <input type="date" className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" {...register("due_date")} />
            </label>
          </div>
          <label className="block text-sm font-medium">
            Labels
            <input className="mt-2 w-full rounded-md border border-slate-200 px-3 py-2 dark:border-slate-800 dark:bg-slate-900" placeholder="api, frontend, launch" {...register("labels" as never)} />
          </label>
          <Button disabled={createMutation.isPending}>Create task</Button>
        </form>
      </Modal>
    </div>
  );
}

