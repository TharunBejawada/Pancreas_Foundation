import type { ReactNode } from "react";
import Icon, { type IconName } from "./Icon";

/** Title row every admin screen starts with; put primary actions in `children`. */
export function PageHeader({ title, description, children }: { title: string; description?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {children}
    </header>
  );
}

export function EmptyState({ icon, children }: { icon: IconName; children: ReactNode }) {
  return (
    <div className="empty">
      <span><Icon name={icon} /></span>
      {children}
    </div>
  );
}
