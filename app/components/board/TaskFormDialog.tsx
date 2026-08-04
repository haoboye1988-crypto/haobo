"use client";

import { useState } from "react";
import type { Priority, Task, TaskStatus } from "../../types/task";
import { Button, Dialog, Input, Select } from "../ui";

type FormValue = Pick<Task, "title" | "description" | "priority" | "status" | "assignee" | "module">;
const emptyForm: FormValue = { title: "", description: "", priority: "medium", status: "backlog", assignee: "未分配", module: "Web App" };

export function TaskFormDialog({ open, task, onClose, onSubmit }: { open: boolean; task?: Task | null; onClose: () => void; onSubmit: (value: FormValue) => void }) {
  const [value, setValue] = useState<FormValue>(() => task ? { title: task.title, description: task.description, priority: task.priority, status: task.status, assignee: task.assignee, module: task.module } : emptyForm);
  const [saving, setSaving] = useState(false);
  const submit = async () => { if (!value.title.trim()) return; setSaving(true); await Promise.resolve(); onSubmit(value); setSaving(false); onClose(); };
  return <Dialog open={open} onClose={onClose} title={task ? "编辑任务" : "创建新任务"} description="将目标描述为清晰、可验证的工作单元。" footer={<><Button onClick={onClose}>取消</Button><Button variant="primary" disabled={!value.title.trim() || saving} onClick={submit}>{saving ? "保存中…" : task ? "保存更改" : "创建任务"}</Button></>}>
    <div className="form-grid"><label className="field field-full"><span>任务标题</span><Input autoFocus value={value.title} onChange={(event) => setValue({ ...value, title: event.target.value })} placeholder="例如：接入 App Server 事件流" /></label><label className="field field-full"><span>任务描述</span><textarea value={value.description} onChange={(event) => setValue({ ...value, description: event.target.value })} placeholder="说明范围、目标和验收条件…" /></label><label className="field"><span>优先级</span><Select label="优先级" value={value.priority} onChange={(event) => setValue({ ...value, priority: event.target.value as Priority })}><option value="urgent">紧急</option><option value="high">高</option><option value="medium">中</option><option value="low">低</option></Select></label><label className="field"><span>状态</span><Select label="状态" value={value.status} onChange={(event) => setValue({ ...value, status: event.target.value as TaskStatus })}><option value="backlog">待办</option><option value="running">进行中</option><option value="approval">等待审批</option><option value="done">已完成</option></Select></label><label className="field"><span>负责人</span><Select label="负责人" value={value.assignee} onChange={(event) => setValue({ ...value, assignee: event.target.value })}><option>未分配</option><option>Haobo</option><option>Mia</option><option>Leo</option><option>Nora</option></Select></label><label className="field"><span>模块</span><Input value={value.module} onChange={(event) => setValue({ ...value, module: event.target.value })} /></label></div>
  </Dialog>;
}
