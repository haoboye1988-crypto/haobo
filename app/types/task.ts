export type TaskStatus = "backlog" | "running" | "approval" | "done";
export type Priority = "urgent" | "high" | "medium" | "low";
export type AppView = "board" | "runs" | "approvals" | "changes" | "costs";
export type BoardView = "kanban" | "list";

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: Priority;
  project: string;
  module: string;
  labels: string[];
  assignee: string;
  agent: string;
  branch: string;
  createdAt: string;
  updatedAt: string;
  dueDate?: string;
  comments: number;
  tokens: number;
  cost: number;
  progress: number;
  subtasks: Subtask[];
  files: number;
  additions: number;
  deletions: number;
  approval?: "waiting" | "approved" | "rejected";
}

export interface TaskFilters {
  query: string;
  assignee: string;
  priority: string;
  status: string;
  sort: "updated-desc" | "updated-asc" | "priority";
}

export interface RunRecord {
  id: string;
  agent: string;
  task: string;
  status: "queued" | "running" | "success" | "failed" | "cancelled";
  startedAt: string;
  duration: string;
  tokens: number;
  cost: number;
  summary: string;
}

export interface ApprovalRecord {
  id: string;
  title: string;
  type: string;
  agent: string;
  project: string;
  risk: "low" | "medium" | "high";
  submittedAt: string;
  diff: string;
  status: "pending" | "approved" | "rejected" | "changes_requested";
}

export interface ChangeRecord {
  id: string;
  file: string;
  task: string;
  agent: string;
  additions: number;
  deletions: number;
  updatedAt: string;
  status: "modified" | "added" | "deleted";
}
