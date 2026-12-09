
"use client";

import { useState } from "react";
import { CalendarDays, Clock, UserRound } from "lucide-react";
import { initialInterviews } from "@/lib/data";
import { getStatusColor } from "@/lib/utils";

export default function InterviewsPage() {
  const [interviews, setInterviews] = useState(initialInterviews);
  const [showForm, setShowForm] = useState(false);
  const [candidate, setCandidate] = useState("");
  const [position, setPosition] = useState("HR Executive");
  const [interviewer, setInterviewer] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  function addInterview(e: React.FormEvent) {
    e.preventDefault();

    setInterviews((previous) => [
      {
        id: `INT${Date.now()}`,
        candidate,
        position,
        interviewer,
        date,
        time,
        status: "Scheduled",
      },
      ...previous,
    ]);

    setCandidate("");
    setInterviewer("");
    setDate("");
    setTime("");
    setShowForm(false);
  }

  function updateInterview(id: string, status: "Scheduled" | "Completed" | "Cancelled") {
    setInterviews((previous) =>
      previous.map((item) => item.id === id ? { ...item, status } : item)
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Interviews</h1>
          <p className="mt-1 text-sm text-gray-500">
            Organize and track candidate interviews.
          </p>
        </div>

        <button onClick={() => setShowForm(!showForm)} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">
          + Schedule Interview
        </button>
      </div>

      {showForm && (
        <form onSubmit={addInterview} className="grid gap-3 rounded-2xl border bg-white p-5 sm:grid-cols-2">
          <input required value={candidate} onChange={(e) => setCandidate(e.target.value)} placeholder="Candidate name" className="rounded-xl border p-3 text-sm" />
          <select value={position} onChange={(e) => setPosition(e.target.value)} className="rounded-xl border p-3 text-sm">
            <option>HR Executive</option>
            <option>Software Developer</option>
            <option>Data Analyst</option>
            <option>Marketing Executive</option>
          </select>
          <input required value={interviewer} onChange={(e) => setInterviewer(e.target.value)} placeholder="Interviewer name" className="rounded-xl border p-3 text-sm" />
          <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-xl border p-3 text-sm" />
          <input required type="time" value={time} onChange={(e) => setTime(e.target.value)} className="rounded-xl border p-3 text-sm" />
          <button className="rounded-xl bg-indigo-600 p-3 text-sm font-semibold text-white">
            Save Interview
          </button>
        </form>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {interviews.map((item) => (
          <div key={item.id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                <CalendarDays size={22} />
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(item.status)}`}>
                {item.status}
              </span>
            </div>

            <h2 className="mt-5 text-lg font-bold text-gray-900">{item.candidate}</h2>
            <p className="mt-1 text-sm text-gray-500">{item.position}</p>

            <div className="mt-5 space-y-3 text-sm text-gray-600">
              <p className="flex items-center gap-2"><UserRound size={16} /> {item.interviewer}</p>
              <p className="flex items-center gap-2"><CalendarDays size={16} /> {item.date}</p>
              <p className="flex items-center gap-2"><Clock size={16} /> {item.time}</p>
            </div>

            <select
              value={item.status}
              onChange={(e) => updateInterview(item.id, e.target.value as "Scheduled" | "Completed" | "Cancelled")}
              className="mt-5 w-full rounded-xl border border-gray-200 p-3 text-sm"
            >
              <option>Scheduled</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}
