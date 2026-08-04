import type { ApprovalRecord, ChangeRecord, RunRecord, Task } from "../types/task";

export const projects = ["codex-task-hub", "website-redesign", "api-platform"];
export const workspaces = ["Haobo 的工作区", "产品研发团队", "AI 实验室"];

export const initialTasks: Task[] = [
  {
    id: "TASK-1042", title: "重构 Codex 任务看板", description: "建立可维护的组件体系，完善筛选、主题与响应式交互。",
    status: "running", priority: "urgent", project: "codex-task-hub", module: "Web App", labels: ["Frontend", "UX"],
    assignee: "Haobo", agent: "Codex #01", branch: "agent/dashboard-refactor", createdAt: "8月4日 09:12", updatedAt: "刚刚", dueDate: "8月8日",
    comments: 8, tokens: 42800, cost: 1.84, progress: 68, files: 12, additions: 642, deletions: 118,
    subtasks: [{ id: "s1", title: "建立设计 Token", done: true }, { id: "s2", title: "拆分看板组件", done: true }, { id: "s3", title: "完成响应式验证", done: false }],
  },
  {
    id: "TASK-1043", title: "接入 App Server 事件流", description: "将 thread、turn 与 approval 事件映射为任务活动记录。",
    status: "backlog", priority: "high", project: "codex-task-hub", module: "App Server", labels: ["Backend", "Events"],
    assignee: "未分配", agent: "未分配", branch: "agent/app-server-events", createdAt: "8月4日 10:05", updatedAt: "12 分钟前", dueDate: "8月12日",
    comments: 3, tokens: 0, cost: 0, progress: 0, files: 0, additions: 0, deletions: 0,
    subtasks: [{ id: "s4", title: "确认事件 Schema", done: false }, { id: "s5", title: "实现事件适配层", done: false }],
  },
  {
    id: "TASK-1044", title: "审批中心风险分级", description: "集中呈现命令、文件写入与发布请求，增加危险操作确认。",
    status: "approval", priority: "high", project: "codex-task-hub", module: "Approvals", labels: ["Security"],
    assignee: "Mia", agent: "Codex #02", branch: "agent/approval-center", createdAt: "8月4日 11:22", updatedAt: "3 分钟前", dueDate: "今天",
    comments: 5, tokens: 18640, cost: 0.76, progress: 92, files: 5, additions: 238, deletions: 41, approval: "waiting",
    subtasks: [{ id: "s6", title: "风险等级 Badge", done: true }, { id: "s7", title: "驳回确认流程", done: false }],
  },
  {
    id: "TASK-1040", title: "Git Worktree 任务隔离", description: "为每个并行 Agent 创建独立工作目录，避免文件冲突。",
    status: "done", priority: "medium", project: "codex-task-hub", module: "Git", labels: ["Infrastructure"],
    assignee: "Leo", agent: "Codex #03", branch: "agent/worktree-isolation", createdAt: "8月3日 14:10", updatedAt: "昨天 14:32",
    comments: 6, tokens: 22190, cost: 0.93, progress: 100, files: 6, additions: 184, deletions: 26,
    subtasks: [{ id: "s8", title: "创建 Worktree", done: true }, { id: "s9", title: "清理策略", done: true }],
  },
  {
    id: "TASK-1045", title: "运行成本统计", description: "汇总 Token、运行时间、成本趋势和任务成功率。",
    status: "backlog", priority: "low", project: "codex-task-hub", module: "Analytics", labels: ["Data"],
    assignee: "未分配", agent: "未分配", branch: "agent/cost-analytics", createdAt: "8月4日 12:00", updatedAt: "1 小时前",
    comments: 1, tokens: 0, cost: 0, progress: 0, files: 0, additions: 0, deletions: 0,
    subtasks: [{ id: "s10", title: "确定指标口径", done: false }],
  },
  {
    id: "TASK-1041", title: "补充端到端测试", description: "覆盖任务创建、暂停、恢复、审批与完成流程。",
    status: "running", priority: "medium", project: "codex-task-hub", module: "Quality", labels: ["Testing"],
    assignee: "Nora", agent: "Codex #04", branch: "agent/e2e-tests", createdAt: "8月3日 16:35", updatedAt: "6 分钟前", dueDate: "8月9日",
    comments: 4, tokens: 12380, cost: 0.51, progress: 41, files: 3, additions: 97, deletions: 12,
    subtasks: [{ id: "s11", title: "任务 CRUD", done: true }, { id: "s12", title: "审批流程", done: false }, { id: "s13", title: "移动端", done: false }],
  },
  {
    id: "TASK-1039", title: "命令输出日志虚拟化", description: "长时间运行时只渲染可见日志，降低页面内存占用。",
    status: "done", priority: "low", project: "codex-task-hub", module: "Performance", labels: ["Performance"],
    assignee: "Mia", agent: "Codex #02", branch: "agent/log-virtualization", createdAt: "8月2日 09:30", updatedAt: "8月3日 18:20",
    comments: 2, tokens: 9900, cost: 0.38, progress: 100, files: 4, additions: 126, deletions: 55,
    subtasks: [{ id: "s14", title: "性能基线", done: true }, { id: "s15", title: "虚拟列表", done: true }],
  },
];

export const runRecords: RunRecord[] = [
  { id: "RUN-8821", agent: "Codex #01", task: "重构 Codex 任务看板", status: "running", startedAt: "23:41", duration: "18m 24s", tokens: 42800, cost: 1.84, summary: "正在重构任务详情抽屉" },
  { id: "RUN-8820", agent: "Codex #04", task: "补充端到端测试", status: "running", startedAt: "23:36", duration: "23m 08s", tokens: 12380, cost: 0.51, summary: "正在运行交互测试" },
  { id: "RUN-8819", agent: "Codex #03", task: "Git Worktree 任务隔离", status: "success", startedAt: "22:18", duration: "12m 41s", tokens: 22190, cost: 0.93, summary: "验证通过，6 个文件已更新" },
  { id: "RUN-8818", agent: "Codex #02", task: "审批中心风险分级", status: "failed", startedAt: "21:52", duration: "7m 19s", tokens: 8240, cost: 0.34, summary: "测试环境缺少审批权限" },
  { id: "RUN-8817", agent: "Codex #05", task: "升级依赖", status: "cancelled", startedAt: "20:07", duration: "2m 03s", tokens: 1630, cost: 0.06, summary: "用户主动取消" },
];

export const initialApprovals: ApprovalRecord[] = [
  { id: "APR-204", title: "发布重构后的任务中心", type: "生产部署", agent: "Codex #02", project: "codex-task-hub", risk: "high", submittedAt: "3 分钟前", diff: "12 个文件 · +642 −118", status: "pending" },
  { id: "APR-203", title: "执行数据库迁移预检", type: "命令执行", agent: "Codex #03", project: "api-platform", risk: "medium", submittedAt: "18 分钟前", diff: "只读检查 · 无文件变更", status: "pending" },
  { id: "APR-202", title: "更新测试快照", type: "文件写入", agent: "Codex #04", project: "codex-task-hub", risk: "low", submittedAt: "1 小时前", diff: "2 个文件 · +34 −28", status: "approved" },
];

export const changeRecords: ChangeRecord[] = [
  { id: "CH-1", file: "app/components/board/KanbanBoard.tsx", task: "重构 Codex 任务看板", agent: "Codex #01", additions: 184, deletions: 0, updatedAt: "刚刚", status: "added" },
  { id: "CH-2", file: "app/globals.css", task: "重构 Codex 任务看板", agent: "Codex #01", additions: 216, deletions: 84, updatedAt: "2 分钟前", status: "modified" },
  { id: "CH-3", file: "app/components/TaskDetailDrawer.tsx", task: "审批中心风险分级", agent: "Codex #02", additions: 148, deletions: 22, updatedAt: "4 分钟前", status: "modified" },
  { id: "CH-4", file: "app/_sites-preview/SkeletonPreview.tsx", task: "清理初始模板", agent: "Codex #01", additions: 0, deletions: 96, updatedAt: "昨天", status: "deleted" },
];

export const activityLog = [
  ["23:41:07", "读取项目结构与现有组件", "success"],
  ["23:41:12", "建立任务与筛选数据模型", "success"],
  ["23:41:25", "更新 KanbanBoard 组件", "success"],
  ["23:42:31", "正在验证响应式布局", "running"],
] as const;
