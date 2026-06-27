import { api } from "./api";
import type { DashboardStats, Task, TaskPriority, TaskStatus } from "../types";

export type TaskPayload = {
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date?: string;
  labels: string[];
  project_id: string;
  assigned_user_id?: string | null;
};

export const taskService = {
  dashboard: async () => {
    const { data } = await api.get<DashboardStats>("/dashboard");
    return data;
  },
  list: async (params?: { search?: string; status?: string }) => {
    const { data } = await api.get<Task[]>("/tasks", { params });
    return data;
  },
  create: async (payload: TaskPayload) => {
    const { data } = await api.post<Task>("/tasks", payload);
    return data;
  },
  update: async (id: string, payload: Partial<TaskPayload>) => {
    const { data } = await api.put<Task>(`/tasks/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    await api.delete(`/tasks/${id}`);
  },
};

