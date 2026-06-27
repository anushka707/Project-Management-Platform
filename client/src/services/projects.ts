import { api } from "./api";
import type { Project, Workspace } from "../types";

export type ProjectPayload = {
  name: string;
  key: string;
  description?: string;
  color: string;
  workspace_id: string;
};

export const projectService = {
  workspaces: async () => {
    const { data } = await api.get<Workspace[]>("/workspaces");
    return data;
  },
  createWorkspace: async (payload: { name: string; description?: string }) => {
    const { data } = await api.post<Workspace>("/workspaces", payload);
    return data;
  },
  list: async () => {
    const { data } = await api.get<Project[]>("/projects");
    return data;
  },
  create: async (payload: ProjectPayload) => {
    const { data } = await api.post<Project>("/projects", payload);
    return data;
  },
  update: async (id: string, payload: Partial<ProjectPayload>) => {
    const { data } = await api.put<Project>(`/projects/${id}`, payload);
    return data;
  },
  remove: async (id: string) => {
    await api.delete(`/projects/${id}`);
  },
};

