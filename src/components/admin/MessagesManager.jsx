import { MailOpen, Mail, Trash2, Reply } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";

export default function MessagesManager({ messages, onRefresh }) {
  const toast = useToast();

  const toggleRead = async (msg) => {
    try {
      await api.patch(`/messages/${msg._id}/read`, { read: !msg.read });
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await api.delete(`/messages/${id}`);
      toast.success("Message deleted.");
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Messages Inbox
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Inquiries submitted through your portfolio contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center text-slate-500">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`glass-panel rounded-2xl p-5 border transition ${
                !msg.read ? "border-sky-500/50 bg-sky-500/5" : ""
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-sky-500" />}
                    <span className="font-display font-bold text-slate-900 dark:text-white">
                      {msg.name}
                    </span>
                    <span className="text-xs font-mono-tech text-sky-500">{msg.email}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {msg.subject} · {new Date(msg.createdAt).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`mailto:${msg.email}?subject=Re:%20${encodeURIComponent(msg.subject || "Portfolio Inquiry")}`}
                    className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20"
                    title="Reply via email"
                  >
                    <Reply className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => toggleRead(msg)}
                    className="p-2 rounded-lg bg-sky-500/10 text-sky-500 hover:bg-sky-500/20"
                    title={msg.read ? "Mark unread" : "Mark read"}
                  >
                    {msg.read ? <Mail className="w-4 h-4" /> : <MailOpen className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
