import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { useState } from "react";

export function Toast({ message, type = "success", visible, onClose }) {
  const styles = {
    success: {
      icon: CheckCircle,
      className: "border-green-500/30 bg-green-500/10 text-green-300",
    },

    error: {
      icon: XCircle,
      className: "border-red-500/30 bg-red-500/10 text-red-300",
    },

    info: {
      icon: Info,
      className: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    },
  };

  const currentStyle = styles[type];
  const Icon = currentStyle.icon;

  return (
    <div
      className={`fixed right-6 top-6 z-50 flex min-w-80 items-center gap-3 rounded-xl border p-4 shadow-xl backdrop-blur-md transition-all duration-300 ease-out
        ${currentStyle.className}
        ${
          visible
            ? "translate-x-0 opacity-100"
            : "translate-x-10 opacity-0 pointer-events-none"
        }`}
    >
      <Icon className="size-5 shrink-0" />

      <p className="flex-1 text-sm font-medium">{message}</p>

      <button
        type="button"
        onClick={onClose}
        className="cursor-pointer opacity-60 transition hover:opacity-100"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

export function showNotification(message, type = "success") {
  const [notification, setNotification] = useState({
    message: "",
    type: "success",
    visible: false,
  });

  setNotification({
    message,
    type,
    visible: true,
  });

  setTimeout(() => {
    setNotification((previous) => ({
      ...previous,
      visible: false,
    }));
  }, 3000);
}
