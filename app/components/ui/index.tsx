"use client";

import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

export function Icon({ name }: { name: string }) {
  const icons: Record<string, string> = {
    board: "▦", runs: "▶", approvals: "✓", changes: "±", costs: "∿", settings: "⚙",
    search: "⌕", bell: "●", sun: "☼", moon: "◐", chevron: "⌄", plus: "+", more: "•••",
    menu: "☰", close: "×", filter: "≡", save: "↓", columns: "▥", list: "☷", arrow: "→",
    comment: "◌", subtask: "✓", token: "◇", branch: "⌘", edit: "✎", trash: "−", check: "✓",
  };
  return <span className="ui-icon" aria-hidden="true">{icons[name] ?? "·"}</span>;
}

export function Button({ variant = "secondary", icon, children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; icon?: string }) {
  return <button className={`button button-${variant} ${className}`} {...props}>{icon && <Icon name={icon} />}{children}</button>;
}

export function IconButton({ label, icon, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string; icon: string }) {
  return <button className={`icon-button ${className}`} aria-label={label} title={label} {...props}><Icon name={icon} /></button>;
}

export function Badge({ tone = "neutral", children, dot = false }: { tone?: string; children: ReactNode; dot?: boolean }) {
  return <span className={`badge badge-${tone}`}>{dot && <i />}{children}</span>;
}

export function Input({ icon, className = "", ...props }: InputHTMLAttributes<HTMLInputElement> & { icon?: string }) {
  return <label className={`input-shell ${className}`}>{icon && <Icon name={icon} />}<input {...props} /></label>;
}

export function Select({ label, className = "", children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return <label className={`select-shell ${className}`}><span className="sr-only">{label}</span><select aria-label={label} {...props}>{children}</select><Icon name="chevron" /></label>;
}

export function Dialog({ open, onClose, title, description, children, footer, size = "medium" }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode; footer?: ReactNode; size?: "small" | "medium" | "large" }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return <div className="dialog-backdrop" onMouseDown={onClose} role="presentation"><section className={`dialog dialog-${size}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title" onMouseDown={(event) => event.stopPropagation()}>
    <header className="dialog-header"><div><h2 id="dialog-title">{title}</h2>{description && <p>{description}</p>}</div><IconButton label="关闭" icon="close" onClick={onClose} /></header>
    <div className="dialog-body">{children}</div>{footer && <footer className="dialog-footer">{footer}</footer>}
  </section></div>;
}

export function ConfirmDialog({ open, title, message, confirmLabel, danger = false, onConfirm, onClose }: { open: boolean; title: string; message: string; confirmLabel: string; danger?: boolean; onConfirm: () => void; onClose: () => void }) {
  return <Dialog open={open} onClose={onClose} title={title} description={message} size="small" footer={<><Button onClick={onClose}>取消</Button><Button variant={danger ? "danger" : "primary"} onClick={onConfirm}>{confirmLabel}</Button></>}><div className={`confirm-symbol ${danger ? "danger" : ""}`}>!</div></Dialog>;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return <div className="empty-state"><div className="empty-illustration"><span /><span /><span /></div><h3>{title}</h3><p>{description}</p>{action}</div>;
}

export function LoadingSkeleton() {
  return <div className="loading-skeleton" role="status" aria-label="正在加载"><div className="skeleton-line wide" /><div className="skeleton-line" /><div className="skeleton-grid">{[1,2,3,4].map((item) => <div className="skeleton-card" key={item}><i /><i /><i /></div>)}</div></div>;
}

export function Toast({ message, tone, onClose }: { message: string; tone: "success" | "error" | "info"; onClose: () => void }) {
  return <div className={`toast toast-${tone}`} role="status"><span>{tone === "success" ? "✓" : tone === "error" ? "!" : "i"}</span><p>{message}</p><IconButton label="关闭提示" icon="close" onClick={onClose} /></div>;
}
