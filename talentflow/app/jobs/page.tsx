
"use client";

import { useState } from "react";
import { MapPin, BriefcaseBusiness, Plus } from "lucide-react";
import { initialJobs } from "@/lib/data";
import { getStatusColor } from "@/lib/utils";

export default function JobsPage() {
  const [jobs, setJobs] = useState(initialJobs);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [department, setDepartment] = useState("Human Resources");
  const [location, setLocation] = useState("Coimbatore");

  function addJob(e: React.FormEvent) {
    e.preventDefault();

    setJobs((previous) => [
      {
        id: `JOB${Date.now()}`,
        title,
        department,
        location,
        type: "Full-time",
        openings: 1,
        status: "Active",
      },
      ...previous,
    ]);

    setTitle("");
    setShowForm(false);
  }

  function toggleJob(id: string) {
    setJobs((previous) =>
      previous.map((job) =>
        job.id === id
          ? { ...job, status: job.status === "Active" ? "Closed" : "Active" }
          : job
      )
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Job Openings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage vacancies across your organization.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white"
        >
          <Plus size={18} /> Create Job
        </button>
      </div>

      {showForm && (
        <form onSubmit={addJob} className="grid gap-3 rounded-2xl border bg-white p-5 sm:grid-cols-3">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Job title"
            className="rounded-xl border p-3 text-sm"
          />
          <select value={department} onChange={(e) => setDepartment(e.target.value)} className="rounded-xl border p-3 text-sm">
            <option>Human Resources</option>
            <option>Technology</option>
            <option>Analytics</option>
            <option>Marketing</option>
          </select>
          <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="rounded-xl border p-3 text-sm" />
          <button className="rounded-xl bg-indigo-600 p-3 text-sm font-semibold text-white sm:col-span-3">
            Save Job Opening
          </button>
        </form>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {jobs.map((job) => (
          <div key={job.id} className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                <BriefcaseBusiness size={23} />
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(job.status)}`}>
                {job.status}
              </span>
            </div>

            <h2 className="mt-5 text-lg font-bold text-gray-900">{job.title}</h2>
            <p className="mt-1 text-sm text-gray-500">{job.department}</p>

            <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={16} /> {job.location}
            </div>
            <div className="mt-2 text-sm text-gray-500">
              {job.type} · {job.openings} opening(s)
            </div>

            <button
              onClick={() => toggleJob(job.id)}
              className="mt-6 w-full rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
            >
              {job.status === "Active" ? "Close Position" : "Reopen Position"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
