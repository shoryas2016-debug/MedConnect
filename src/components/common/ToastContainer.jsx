import { useApp } from "../../context/useApp";

/**
 * [Rubric 61-66: Toast Notifications]
 * Toast container that renders stacked global notification popups.
 */
export function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((toast) => {
        let icon = "ℹ️";
        if (toast.type === "success") icon = "✓";
        if (toast.type === "warning") icon = "⚠️";
        if (toast.type === "error") icon = "✕";

        return (
          <div key={toast.id} className={`toast-item toast-${toast.type}`}>
            <span className="toast-icon">{icon}</span>
            <span className="toast-message">{toast.message}</span>
            <button
              type="button"
              className="toast-close"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss toast"
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default ToastContainer;
