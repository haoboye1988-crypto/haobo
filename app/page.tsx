"use client";

import { useMemo, useState } from "react";

type Status = "backlog" | "running" | "review" | "done";
type Task = {
  id: number;
  title: string;
  description: string;
  status: Status;
  priority: "高" | "中" | "低";
  branch: string;
  progress: number;
  agent: string;
  updated: string;
  files: number;
  additions: number;
};

const initialTasks: Task[] = [
  { id: 1, title: "构建 Codex 任务看板", description: "实现任务状态流转、筛选与实时运行视图", status: "running", priority: "高", branch: "agent/task-board", progress: 68, agent: "Codex #01", updated: "刚刚", files: 8, additions: 426 },
  { id: 2, title: "接入 App Server 事件流", description: "将 thread、turn 和 approval 事件映射到任务", status: "backlog", priority: "高", branch: "agent/app-server", progress: 0, agent: "未分配", updated: "12 分钟前", files: 0, additions: 0 },
  { id: 3, title: "设计审批中心", description: "集中处理命令执行和文件写入请求", status: "review", priority: "中", branch: "agent/approvals", progress: 92, agent: "Codex #02", updated: "3 分钟前", files: 5, additions: 238 },
  { id: 4, title: "Git Worktree 隔离", description: "为每个并行任务创建独立工作目录", status: "done", priority: "中", branch: "agent/worktrees", progress: 100, agent: "Codex #03", updated: "今天 14:32", files: 6, additions: 184 },
  { id: 5, title: "运行成本统计", description: "汇总耗时、Token 与任务成功率", status: "backlog", priority: "低", branch: "agent/usage", progress: 0, agent: "未分配", updated: "1 小时前", files: 0, additions: 0 },
  { id: 6, title: "补充端到端测试", description: "覆盖任务创建、暂停、恢复和完成流程", status: "running", priority: "中", branch: "agent/e2e-tests", progress: 41, agent: "Codex #04", updated: "6 分钟前", files: 3, additions: 97 },
];

const columns: { key: Status; label: string; dot: string }[] = [
  { key: "backlog", label: "待办", dot: "#89909b" },
  { key: "running", label: "执行中", dot: "#7c6cf2" },
  { key: "review", label: "待确认", dot: "#e7a238" },
  { key: "done", label: "已完成", dot: "#31ad79" },
];

const logs = [
  ["14:41:07", "读取项目结构与现有组件"],
  ["14:41:12", "创建任务看板数据模型"],
  ["14:41:25", "更新 app/page.tsx"],
  ["14:41:31", "正在生成响应式样式…"],
];

export default function Home() {
  const [tasks, setTasks] = useState(initialTasks);
  const [active, setActive] = useState(1);
  const [query, setQuery] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [view, setView] = useState<"board" | "list">("board");
  const selected = tasks.find((task) => task.id === active) ?? tasks[0];
  const visible = useMemo(() => tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase())), [tasks, query]);

  const moveTask = (id: number, status: Status) => setTasks((items) => items.map((item) => item.id === id ? { ...item, status, progress: status === "done" ? 100 : item.progress } : item));
  const createTask = () => {
    if (!newTitle.trim()) return;
    const task: Task = { id: Date.now(), title: newTitle.trim(), description: "等待补充任务说明", status: "backlog", priority: "中", branch: "未创建分支", progress: 0, agent: "未分配", updated: "刚刚", files: 0, additions: 0 };
    setTasks((items) => [task, ...items]); setActive(task.id); setNewTitle(""); setShowCreate(false);
  };

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">C</span><span>Command</span></div>
        <nav className="nav-group" aria-label="主导航">
          <p className="nav-label">工作空间</p>
          <button className="nav-item active"><span>▦</span>任务看板<span className="nav-count">{tasks.length}</span></button>
          <button className="nav-item"><span>◫</span>运行记录</button>
          <button className="nav-item"><span>◇</span>审批中心<span className="alert-count">1</span></button>
          <button className="nav-item"><span>⌁</span>代码变更</button>
        </nav>
        <nav className="nav-group projects">
          <p className="nav-label">项目 <button aria-label="添加项目">＋</button></p>
          <button className="nav-item"><span className="project-dot violet" />codex-task-hub</button>
          <button className="nav-item"><span className="project-dot cyan" />website-redesign</button>
          <button className="nav-item"><span className="project-dot amber" />api-platform</button>
        </nav>
        <div className="sidebar-footer">
          <div className="usage-row"><span>本周运行时间</span><strong>6.8h / 10h</strong></div>
          <div className="usage-track"><span /></div>
          <button className="profile"><span className="avatar">H</span><span><strong>Haobo</strong><small>个人工作区</small></span><b>•••</b></button>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div><p className="eyebrow">codex-task-hub</p><h1>任务看板 <span>{tasks.length}</span></h1></div>
          <div className="top-actions">
            <label className="search"><span>⌕</span><input aria-label="搜索任务" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索任务…" /><kbd>⌘ K</kbd></label>
            <button className="icon-button" aria-label="通知">◌<i /></button>
            <button className="primary" onClick={() => setShowCreate(true)}>＋ 新建任务</button>
          </div>
        </header>

        <div className="toolbar">
          <div className="view-toggle"><button className={view === "board" ? "selected" : ""} onClick={() => setView("board")}>▦ 看板</button><button className={view === "list" ? "selected" : ""} onClick={() => setView("list")}>☷ 列表</button></div>
          <div className="filters"><button>所有负责人⌄</button><button>优先级⌄</button><button>更新时间⌄</button><button className="more">•••</button></div>
        </div>

        {view === "board" ? <div className="board">
          {columns.map((column) => {
            const list = visible.filter((task) => task.status === column.key);
            return <section className="column" key={column.key} onDragOver={(e) => e.preventDefault()} onDrop={(e) => moveTask(Number(e.dataTransfer.getData("taskId")), column.key)}>
              <header className="column-head"><span className="status-dot" style={{ background: column.dot }} />{column.label}<b>{list.length}</b><button aria-label={`添加${column.label}任务`}>＋</button></header>
              <div className="cards">{list.map((task) => <TaskCard key={task.id} task={task} selected={task.id === active} onClick={() => setActive(task.id)} />)}</div>
            </section>;
          })}
        </div> : <div className="list-view">{visible.map((task) => <button key={task.id} onClick={() => setActive(task.id)}><span className={`list-status ${task.status}`} /> <strong>{task.title}</strong><span>{task.agent}</span><span>{task.updated}</span><em>{task.priority}</em></button>)}</div>}
      </section>

      <aside className="detail-panel">
        <header className="detail-head"><span className="running-pill"><i />{selected.status === "running" ? "执行中" : columns.find(c => c.key === selected.status)?.label}</span><button>•••</button><button aria-label="关闭详情">×</button></header>
        <div className="detail-body">
          <p className="task-id">TASK-{String(selected.id).padStart(3, "0")}</p>
          <h2>{selected.title}</h2><p className="description">{selected.description}</p>
          <dl className="meta-grid"><dt>优先级</dt><dd><span className={`priority ${selected.priority}`}>{selected.priority}</span></dd><dt>负责人</dt><dd><span className="mini-avatar">C</span>{selected.agent}</dd><dt>分支</dt><dd><code>⌘ {selected.branch}</code></dd><dt>更新时间</dt><dd>{selected.updated}</dd></dl>
          <div className="progress-block"><div><span>执行进度</span><strong>{selected.progress}%</strong></div><div className="progress-track"><span style={{ width: `${selected.progress}%` }} /></div></div>
          <div className="tabs"><button className="tab-active">活动</button><button>文件 <b>{selected.files}</b></button><button>详情</button></div>
          <section className="activity">
            <div className="agent-line"><span className="agent-icon">C</span><div><strong>{selected.agent === "未分配" ? "Codex" : selected.agent}</strong><small>正在执行任务</small></div><span className="live"><i />LIVE</span></div>
            <div className="terminal">{logs.map(([time, message], index) => <p key={message} className={index === logs.length - 1 ? "current" : ""}><time>{time}</time><span>{index < 3 ? "✓" : "↻"}</span>{message}</p>)}</div>
            <div className="change-summary"><div><span>代码变更</span><strong><i>+{selected.additions || 426}</i><em>−38</em></strong></div><p><span className="file-icon">TS</span><code>app/page.tsx</code><b>+214</b></p><p><span className="file-icon css">#</span><code>app/globals.css</code><b>+186</b></p></div>
          </section>
        </div>
        <footer className="composer"><textarea aria-label="给 Codex 追加指令" placeholder="给 Codex 追加指令…" /><div><span>⌘ Enter 发送</span><button>↑</button></div></footer>
      </aside>

      {showCreate && <div className="modal-backdrop" onMouseDown={() => setShowCreate(false)}><section className="modal" onMouseDown={(e) => e.stopPropagation()} role="dialog" aria-modal="true"><div className="modal-icon">＋</div><h2>创建新任务</h2><p>描述一个清晰、可验证的开发目标。</p><label>任务名称<input autoFocus value={newTitle} onChange={(e) => setNewTitle(e.target.value)} onKeyDown={(e) => e.key === "Enter" && createTask()} placeholder="例如：接入 App Server 事件流" /></label><div><button className="cancel" onClick={() => setShowCreate(false)}>取消</button><button className="primary" onClick={createTask}>创建任务</button></div></section></div>}
    </main>
  );
}

function TaskCard({ task, selected, onClick }: { task: Task; selected: boolean; onClick: () => void }) {
  return <article className={`task-card ${selected ? "selected-card" : ""}`} draggable onDragStart={(e) => e.dataTransfer.setData("taskId", String(task.id))} onClick={onClick} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onClick()}>
    <div className="card-top"><span className={`priority ${task.priority}`}>{task.priority}</span><button aria-label="任务菜单">•••</button></div>
    <h3>{task.title}</h3><p>{task.description}</p>
    {task.status === "running" && <div className="card-progress"><span style={{ width: `${task.progress}%` }} /></div>}
    <div className="card-meta"><code>⌘ {task.branch}</code><span>{task.updated}</span></div>
    <footer><span className="mini-avatar">{task.agent === "未分配" ? "–" : "C"}</span><span className="comments">◌ {task.files}</span>{task.status === "running" && <span className="pulse-label"><i />运行中</span>}{task.status === "review" && <span className="review-label">等待审批</span>}</footer>
  </article>;
}
