import React from "react";
import { useForm } from "react-hook-form";
import { useSession } from "../context/SessionContext";

const SessionForm = () => {
  const { addSession } = useSession();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    addSession(data);
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white/90 backdrop-blur-md shadow-xl rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-5"
    >
      <div>
        <input
          type="text"
          placeholder="Topic Name"
          {...register("topic", { required: "Topic is required" })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-slate-700"
        />
        {errors.topic && (
          <p className="text-rose-500 text-sm mt-1">{errors.topic.message}</p>
        )}
      </div>

      <div>
        <select
          {...register("subject", { required: "Subject is required" })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-slate-700"
        >
          <option value="">Select Subject</option>
          <option value="DSA">DSA</option>
          <option value="Web Dev">Web Dev</option>
          <option value="DBMS">DBMS</option>
          <option value="OS">OS</option>
          <option value="Other">Other</option>
        </select>
        {errors.subject && (
          <p className="text-rose-500 text-sm mt-1">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <input
          type="number"
          placeholder="Duration in minutes"
          {...register("duration", {
            required: "Duration is required",
            min: { value: 10, message: "Minimum 10 minutes required" },
          })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-slate-700"
        />
        {errors.duration && (
          <p className="text-rose-500 text-sm mt-1">{errors.duration.message}</p>
        )}
      </div>

      <div>
        <select
          {...register("priority", { required: "Priority is required" })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-slate-700"
        >
          <option value="">Select Priority</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
        {errors.priority && (
          <p className="text-rose-500 text-sm mt-1">
            {errors.priority.message}
          </p>
        )}
      </div>

      <div>
        <input
          type="date"
          {...register("date", { required: "Date is required" })}
          className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 text-slate-700"
        />
        {errors.date && (
          <p className="text-rose-500 text-sm mt-1">{errors.date.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-3 rounded-xl font-semibold text-lg transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Add Session
      </button>
    </form>
  );
};

export default SessionForm;