import React from "react";
import { useSession } from "../context/SessionContext";

const SessionCard = ({ session }) => {
  const { deleteSession } = useSession();

  const getPriorityStyle = (priority) => {
    if (priority === "High") {
      return {
        border: "border-rose-500",
        badge: "bg-rose-100 text-rose-700",
      };
    }
    if (priority === "Medium") {
      return {
        border: "border-amber-500",
        badge: "bg-amber-100 text-amber-700",
      };
    }
    if (priority === "Low") {
      return {
        border: "border-emerald-500",
        badge: "bg-emerald-100 text-emerald-700",
      };
    }
    return {
      border: "border-slate-400",
      badge: "bg-slate-100 text-slate-700",
    };
  };

  const styles = getPriorityStyle(session.priority);

  return (
    <div
      className={`bg-white/90 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-5 border-l-8 ${styles.border} border border-slate-200`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-slate-800">{session.topic}</h3>
          <p className="text-sm text-slate-500 mt-1">{session.subject}</p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${styles.badge}`}
        >
          {session.priority}
        </span>
      </div>

      <div className="grid sm:grid-cols-2 gap-3 mt-4 text-sm text-slate-700">
        <p>
          <span className="font-semibold text-slate-900">Subject:</span>{" "}
          {session.subject}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Duration:</span>{" "}
          {session.duration} mins
        </p>
        <p>
          <span className="font-semibold text-slate-900">Priority:</span>{" "}
          {session.priority}
        </p>
        <p>
          <span className="font-semibold text-slate-900">Date:</span>{" "}
          {session.date}
        </p>
      </div>

      <button
        onClick={() => deleteSession(session.id)}
        className="mt-5 bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
      >
        Delete
      </button>
    </div>
  );
};

export default SessionCard;