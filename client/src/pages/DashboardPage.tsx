import { useQuery } from "@tanstack/react-query";
import { CheckCircle2, Clock3, FolderKanban, Plus, TimerReset } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "../components/Button";
import { Card } from "../components/Card";
import { Skeleton } from "../components/Skeleton";
import { taskService } from "../services/tasks";

const statConfig = [
  { key: "total_projects", label: "Total Projects", icon: FolderKanban, color: "text-brand" },
  { key: "tasks_due_today", label: "Tasks Due Today", icon: Clock3, color: "text-amber" },
  { key: "completed_tasks", label: "Completed Tasks", icon: CheckCircle2, color: "text-mint" },
  { key: "pending_tasks", label: "Pending Tasks", icon: TimerReset, color: "text-coral" },
] as const;

export function DashboardPage() {
  const { data, isLoading } = useQuery({ queryKey: ["dashboard"], queryFn: taskService.dashboard });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold">Delivery Overview</h2>
          <p className="text-sm text-slate-500">Track portfolio health, today’s focus, and team activity.</p>
        </div>
        <div className="flex gap-2">
          <Link to="/app/projects">
            <Button variant="secondary">
              <Plus size={18} /> Project
            </Button>
          </Link>
          <Link to="/app/board">
            <Button>
              <Plus size={18} /> Task
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statConfig.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.key} className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <Icon className={stat.color} size={20} />
              </div>
              {isLoading ? <Skeleton className="mt-5 h-8 w-20" /> : <p className="mt-4 text-3xl font-black">{data?.[stat.key] ?? 0}</p>}
            </Card>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <Card className="p-5">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-semibold">Progress Mix</h3>
            <span className="text-sm text-slate-500">Live task distribution</span>
          </div>
          <div className="space-y-4">
            {[
              { label: "Completed", value: data?.completed_tasks ?? 0, color: "bg-mint" },
              { label: "Pending", value: data?.pending_tasks ?? 0, color: "bg-coral" },
              { label: "Due today", value: data?.tasks_due_today ?? 0, color: "bg-amber" },
            ].map((item) => {
              const total = Math.max((data?.completed_tasks ?? 0) + (data?.pending_tasks ?? 0), 1);
              const width = Math.min(100, Math.round((item.value / total) * 100));
              return (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span>{item.label}</span>
                    <span className="font-semibold">{item.value}</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div className={`h-3 rounded-full ${item.color}`} style={{ width: `${width}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="mb-4 font-semibold">Recent Activity</h3>
          <div className="space-y-3">
            {isLoading && [1, 2, 3].map((item) => <Skeleton key={item} className="h-12" />)}
            {!isLoading && data?.recent_activity.length === 0 && <p className="text-sm text-slate-500">No activity yet. Create a project or task to begin.</p>}
            {data?.recent_activity.map((activity) => (
              <div key={activity.id} className="rounded-md bg-slate-50 p-3 text-sm dark:bg-slate-900">
                <p className="font-medium capitalize">{activity.action} {activity.entity_type}</p>
                <p className="truncate text-slate-500">{activity.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

