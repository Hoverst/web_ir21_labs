import "./state-message.css";

export default function StateMessage({
  title,
  children,
  actionLabel,
  onAction,
  tone = "default",
}) {
  return (
    <div
      className={`state-message state-message-${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      <h2>{title}</h2>
      {children && <p>{children}</p>}
      {actionLabel && onAction && (
        <button type="button" className="btn-outline" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
