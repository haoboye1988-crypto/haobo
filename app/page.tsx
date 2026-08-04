"use client";

import { useState } from "react";
import { AppShell } from "./components/app-shell/AppShell";
import { TaskBoard } from "./components/board/TaskBoard";
import { TaskDetailDrawer } from "./components/board/TaskDetailDrawer";
import { TaskFormDialog } from "./components/board/TaskFormDialog";
import { ApprovalCenter, CodeChanges, CostAnalytics, RunHistory } from "./components/views";
import { Toast } from "./components/ui";
import { useTaskHub } from "./hooks/use-task-hub";

export default function Home() {
  const hub = useTaskHub();
  const [createOpen, setCreateOpen] = useState(false);
  const pendingApprovals = hub.approvals.filter((item) => item.status === "pending").length;
  const detail = hub.activeView === "board" && hub.drawerOpen && hub.selectedTask ? <TaskDetailDrawer key={hub.selectedTask.id} task={hub.selectedTask} open={hub.drawerOpen} onClose={() => hub.setDrawerOpen(false)} onUpdate={(patch) => hub.updateTask(hub.selectedTask!.id, patch)} onDelete={() => hub.deleteTask(hub.selectedTask!.id)} onToggleSubtask={(id) => hub.toggleSubtask(hub.selectedTask!.id, id)} /> : undefined;

  return <AppShell detail={detail} state={{
    collapsed: hub.sidebarCollapsed, mobileOpen: hub.mobileSidebarOpen, activeView: hub.activeView, pendingApprovals,
    workspace: hub.workspace, project: hub.project, query: hub.filters.query, theme: hub.theme,
    onCollapse: () => hub.setSidebarCollapsed(!hub.sidebarCollapsed), onMobileClose: () => hub.setMobileSidebarOpen(false), onMobileOpen: () => hub.setMobileSidebarOpen(true),
    onNavigate: hub.setActiveView, onWorkspaceChange: (value) => { hub.setWorkspace(value); hub.notify(`已切换到${value}`); }, onProjectChange: (value) => { hub.setProject(value); hub.setActiveView("board"); hub.notify(`已切换到项目 ${value}`); },
    onQueryChange: (value) => hub.setFilters({ ...hub.filters, query: value }), onThemeToggle: () => hub.setTheme(hub.theme === "light" ? "dark" : "light"), onAction: hub.notify,
  }}>
    {hub.activeView === "board" && <TaskBoard tasks={hub.filteredTasks} totalTasks={hub.tasks.filter((task) => task.project === hub.project).length} selectedId={hub.selectedTask?.id} view={hub.boardView} filters={hub.filters} activeFilterCount={hub.activeFilterCount} onViewChange={hub.setBoardView} onFiltersChange={hub.setFilters} onClearFilters={hub.clearFilters} onSaveView={() => hub.notify("当前视图已保存")} onCreate={() => setCreateOpen(true)} onSelect={hub.selectTask} onMove={hub.moveTask} />}
    {hub.activeView === "runs" && <RunHistory onAction={hub.notify} />}
    {hub.activeView === "approvals" && <ApprovalCenter approvals={hub.approvals} onUpdate={hub.updateApproval} onAction={hub.notify} />}
    {hub.activeView === "changes" && <CodeChanges onAction={hub.notify} />}
    {hub.activeView === "costs" && <CostAnalytics onAction={hub.notify} />}
    {createOpen && <TaskFormDialog key="create-task" open onClose={() => setCreateOpen(false)} onSubmit={hub.createTask} />}
    {hub.toast && <Toast message={hub.toast.message} tone={hub.toast.tone} onClose={() => hub.setToast(null)} />}
  </AppShell>;
}
