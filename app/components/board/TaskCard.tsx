"use client";

import type { Task, TaskStatus } from "../../types/task";
import { Badge, Icon, IconButton, Select } from "../ui";

const priorityLabel = { urgent: "紧急", high: "高", medium: "中", low: "低" } as const;
const priorityTone = { urgent: "danger", high: "orange", medium: "info", low: "neutral" } as const;

export function TaskCard({ task, selected, onSelect, onMove }: { task: Task; selected: boolean; onSelect: () => void; onMove: (status: TaskStatus) => void }) {
  const completed = task.subtasks.filter((item) => item.done).length;
  return <article className={`task-card ${selected ? "selected" : ""}`} draggable onDragStart={(event) => { event.dataTransfer.effectAllowed = "move"; event.dataTransfer.setData("taskId", task.id); }} tabIndex={0} role="button" aria-label={`打开任务 ${task.title}`} onClick={onSelect} onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && onSelect()}>
    <div className="task-card-top"><div className="task-card-badges"><Badge tone={priorityTone[task.priority]}>{task.priority === "urgent" && "! "}{priorityLabel[task.priority]}</Badge><Badge>{task.module}</Badge></div><IconButton label="任务更多操作" icon="more" onClick={(event) => { event.stopPropagation(); onSelect(); }} /></div>
    <h3>{task.title}</h3><p className="task-description">{task.description}</p>
    <div className="task-labels">{task.labels.slice(0, 2).map((label) => <span key={label}>#{label}</span>)}</div>
    {task.status === "running" && <div className="task-run-progress"><div><span>Agent 正在执行</span><strong>{task.progress}%</strong></div><i><b style={{ width: `${task.progress}%` }} /></i></div>}
    {task.approval === "waiting" && <div className="approval-inline"><span>!</span><strong>等待人工审批</strong><small>高风险操作</small></div>}
    <div className="task-metrics"><span title="子任务"><Icon name="subtask" />{completed}/{task.subtasks.length}</span><span title="评论"><Icon name="comment" />{task.comments}</span><span title="Token"><Icon name="token" />{task.tokens ? `${(task.tokens / 1000).toFixed(1)}k` : "—"}</span><strong>${task.cost.toFixed(2)}</strong></div>
    <footer className="task-card-footer"><div className="assignee"><span>{task.assignee === "未分配" ? "?" : task.assignee.slice(0, 1)}</span><small>{task.agent}</small></div><time>{task.updatedAt}</time></footer>
    <div className="task-touch-status" onClick={(event) => event.stopPropagation()}><Select label="更改任务状态" value={task.status} onChange={(event) => onMove(event.target.value as TaskStatus)}><option value="backlog">待办</option><option value="running">进行中</option><option value="approval">等待审批</option><option value="done">已完成</option></Select></div>
  </article>;
}
