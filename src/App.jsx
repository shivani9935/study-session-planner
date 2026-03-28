import React from "react";
import SessionForm from "./components/SessionForm";
import SessionList from "./components/SessionList";
import { useSession } from "./context/SessionContext";

const App = () => {
  const { sessions } = useSession();

  const totalDuration = sessions.reduce(
    (total, session) => total + Number(session.duration),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-indigo-50 to-rose-50 px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">
            Study Session Planner
          </h1>
          <p className="text-slate-500 mt-3 text-base sm:text-lg">
            Organize your study schedule beautifully and stay productive.
          </p>
        </div>

        <div className="mb-8">
          <SessionForm />
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-md border border-slate-200 p-5 text-center mb-8">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-700">
            Total Study Duration
          </h2>
          <p className="text-3xl font-extrabold text-indigo-600 mt-2">
            {totalDuration} mins
          </p>
        </div>

        <SessionList />
      </div>
    </div>
  );
};

export default App;