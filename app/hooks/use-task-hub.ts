"use client";

import { useEffect, useMemo, useState } from "react";
import { initialApprovals, initialTasks } from "../data/mock-data";
import type { AppView, ApprovalRecord, BoardView, Priority, Task, TaskFilters, TaskStatus } from "../types/task";

const defaultFilters: TaskFilters = { query: "", assignee: "all", priority: "all", status: "all", sort: "updated-desc" };
const priorityWeight: Record<Priority, number> = { urgent: 4, high: 3, medium: 2, low: 1 };

export function useTaskHub() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [approvals, setApprovals] = useState<ApprovalRecord[]>(initialApprovals);
  const [activeView, setActiveView] = useState<AppView>("board");
  const [boardView, setBoardView] = useState<BoardView>("kanban");
  const [filters, setFilters] = useState<TaskFilters>(defaultFilters);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(initialTasks[0].id);
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [workspace, setWorkspace] = useState("Haobo 的工作区");
  const [project, setProject] = useState("codex-task-hub");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [storageReady, setStorageReady] = useState(false);
  const [toast, setToast] = useState<{ message: string; tone: "success" | "error" | "info" } | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const storedTasks = window.localStorage.getItem("ccommand.tasks");
        const storedTheme = window.localStorage.getItem("ccommand.theme") as "light" | "dark" | null;
        if (storedTasks) setTasks(JSON.parse(storedTasks));
        if (storedTheme) setTheme(storedTheme);
      } catch { setToast({ message: "本地数据恢复失败，已加载默认任务", tone: "error" }); }
      finally { setStorageReady(true); }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => { document.documentElement.dataset.theme = theme; if (storageReady) window.localStorage.setItem("ccommand.theme", theme); }, [theme, storageReady]);
  useEffect(() => { if (storageReady) window.localStorage.setItem("ccommand.tasks", JSON.stringify(tasks)); }, [tasks, storageReady]);
  useEffect(() => { if (!toast) return; const id = window.setTimeout(() => setToast(null), 3200); return () => window.clearTimeout(id); }, [toast]);

  const filteredTasks = useMemo(() => {
    const list = tasks.filter((task) => {
      const query = filters.query.trim().toLowerCase();
      return task.project === project
        && (!query || `${task.title} ${task.description} ${task.module} ${task.labels.join(" ")}`.toLowerCase().includes(query))
        && (filters.assignee === "all" || task.assignee === filters.assignee)
        && (filters.priority === "all" || task.priority === filters.priority)
        && (filters.status === "all" || task.status === filters.status);
    });
    return [...list].sort((a, b) => filters.sort === "priority" ? priorityWeight[b.priority] - priorityWeight[a.priority] : filters.sort === "updated-asc" ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id));
  }, [tasks, filters, project]);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId) ?? null;
  const activeFilterCount = [filters.query, filters.assignee, filters.priority, filters.status].filter((value, index) => index === 0 ? Boolean(value) : value !== "all").length;
  const notify = (message: string, tone: "success" | "error" | "info" = "success") => setToast({ message, tone });

  const selectTask = (id: string) => { setSelectedTaskId(id); setDrawerOpen(true); };
  const moveTask = (id: string, status: TaskStatus) => {
    setTasks((items) => items.map((task) => task.id === id ? { ...task, status, progress: status === "done" ? 100 : task.progress, approval: status === "approval" ? "waiting" : task.approval, updatedAt: "刚刚" } : task));
    notify(`任务已移动到${status === "backlog" ? "待办" : status === "running" ? "进行中" : status === "approval" ? "等待审批" : "已完成"}`);
  };
  const createTask = (input: Pick<Task, "title" | "description" | "priority" | "status" | "assignee" | "module">) => {
    const number = Math.max(...tasks.map((task) => Number(task.id.split("-")[1]))) + 1;
    const task: Task = { ...input, id: `TASK-${number}`, project, labels: ["New"], agent: "未分配", branch: `agent/${input.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "new-task"}`, createdAt: "刚刚", updatedAt: "刚刚", comments: 0, tokens: 0, cost: 0, progress: 0, subtasks: [], files: 0, additions: 0, deletions: 0 };
    setTasks((items) => [task, ...items]); selectTask(task.id); notify("任务已创建");
    // TODO: replace local state mutation with the App Server task API adapter.
  };
  const updateTask = (id: string, patch: Partial<Task>) => { setTasks((items) => items.map((task) => task.id === id ? { ...task, ...patch, updatedAt: "刚刚" } : task)); notify("任务已保存"); };
  const deleteTask = (id: string) => { setTasks((items) => items.filter((task) => task.id !== id)); setDrawerOpen(false); setSelectedTaskId(null); notify("任务已删除", "info"); };
  const toggleSubtask = (taskId: string, subtaskId: string) => setTasks((items) => items.map((task) => task.id === taskId ? { ...task, subtasks: task.subtasks.map((item) => item.id === subtaskId ? { ...item, done: !item.done } : item) } : task));
  const updateApproval = (id: string, status: ApprovalRecord["status"]) => { setApprovals((items) => items.map((item) => item.id === id ? { ...item, status } : item)); notify(status === "approved" ? "审批已通过" : status === "rejected" ? "审批已驳回" : "已请求修改", status === "rejected" ? "info" : "success"); };
  const clearFilters = () => setFilters(defaultFilters);

  return { tasks, filteredTasks, approvals, activeView, setActiveView, boardView, setBoardView, filters, setFilters, activeFilterCount, clearFilters, selectedTask, selectTask, drawerOpen, setDrawerOpen, sidebarCollapsed, setSidebarCollapsed, mobileSidebarOpen, setMobileSidebarOpen, workspace, setWorkspace, project, setProject, theme, setTheme, toast, setToast, notify, moveTask, createTask, updateTask, deleteTask, toggleSubtask, updateApproval };
}
