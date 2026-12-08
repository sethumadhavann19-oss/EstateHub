export default function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="empty">
      <span className="empty-icon"><Icon size={34} /></span>
      <h2>{title}</h2>
      <p className="muted">{children}</p>
      {action}
    </div>
  );
}
