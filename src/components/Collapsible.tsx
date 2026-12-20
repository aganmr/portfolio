import { useId, useState, type ReactNode } from "react";
import chevron from "../assets/chevron-down.svg";

interface CollapsibleProps {
  title: string;
  subtitle?: string;
  icon?: string;
  defaultOpen?: boolean;
  children: ReactNode;
}

export default function Collapsible({
  title,
  subtitle,
  icon,
  defaultOpen = false,
  children,
}: CollapsibleProps) {
  const [open, setOpen] = useState(defaultOpen);
  const bodyId = useId();

  return (
    <div className="card">
      <button
        type="button"
        className="cardhead"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
      >
        {icon && <img className="ic" src={icon} alt="" />}
        <span className="t">
          <span className="t-title">{title}</span>
          {subtitle && <small>{subtitle}</small>}
        </span>
        <img className={`chev${open ? " chev-open" : ""}`} src={chevron} alt="" />
      </button>
      {open && (
        <div id={bodyId} className="cardbody">
          {children}
        </div>
      )}
    </div>
  );
}
