export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar_url?: string | null;
  created_at: string;
};

export type Workspace = {
  id: string;
  name: string;
  description?: string | null;
  owner_id: string;
  created_at: string;
};

export type Project = {
  id: string;
  name: string;
  key: string;
  description?: string | null;
  color: string;
  workspace_id: string;
  owner_id: string;
  created_at: string;
  updated_at: string;
};

export type TaskStatus = "todo" | "in_progress" | "review" | "done";
export type TaskPriority = "low" | "medium" | "high" | "urgent";

export type Task = {
  id: string;
  title: string;
  description?: string | null;
  priority: TaskPriority;
  status: TaskStatus;
  due_date?: string | null;
  labels: string[];
  project_id: string;
  created_by_id: string;
  assigned_user_id?: string | null;
  created_at: string;
  updated_at: string;
};

export type Activity = {
  id: string;
  actor_id: string;
  action: string;
  entity_type: string;
  entity_id: string;
  detail?: string | null;
  created_at: string;
};

export type DashboardStats = {
  total_projects: number;
  tasks_due_today: number;
  completed_tasks: number;
  pending_tasks: number;
  recent_activity: Activity[];
};

