import React from "react";
import { useSession } from "../context/SessionContext";
import SessionCard from "./SessionCard";

const SessionList = () => {
  const { sessions } = useSession();

  if (sessions.length === 0) {
    return (
      <div className="bg-white/80 border border-dashed border-slate-300 rounded-2xl p-8 text-center text-slate-500 shadow-sm">
        No study sessions added yet.
      </div>
    );
  }

  return (
    <div className="grid gap-5 mt-6">
      {sessions.map((session) => (
        <SessionCard key={session.id} session={session} />
      ))}
    </div>
  );
};

export default SessionList;