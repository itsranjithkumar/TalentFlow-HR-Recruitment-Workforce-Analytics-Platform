
"use client";

import { useMemo, useState } from "react";
import { Search, UserPlus, Filter } from "lucide-react";
import { initialCandidates } from "@/lib/data";
import { getInitials, getStatusColor } from "@/lib/utils";
import { CandidateStatus } from "@/types";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState(initialCandidates);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState("HR Executive");
  const [department, setDepartment] = useState("Human Resources");

  const filtered = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch =
        candidate.name.toLowerCase().includes(search.toLowerCase()) ||
        candidate.email.toLowerCase().includes(search.toLowerCase()) ||
        candidate.position.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = filter === "All" || candidate.status === filter;
      return matchesSearch && matchesStatus;
    });
  }, [candidates, search, filter]);

  function addCandidate(e: React.FormEvent) {
    e.preventDefault();

    const newCandidate = {
      id: `CAN${Date.now()}`,
      name,
      email,
      position,
      department,
      experience: 0,
      source: "Company Website",
      status: "Applied" as CandidateStatus,
      appliedDate: new Date().toISOString().slice(0, 10),
    };

    setCandidates((previous) => [newCandidate, ...previous]);
    setName("");
    setEmail("");
    setShowForm(false);
  }

  function updateStatus(id: string, status: CandidateStatus) {
    setCandidates((previous) =>
      previous.map((candidate) =>
        candidate.id === id ? { ...candidate, status } : candidate
      )
    );
  }

  function deleteCandidate(id: string) {
    if (!window.confirm("Delete this candidate?")) return;
    setCandidates((previous) =>
      previous.filter((candidate) => candidate.id !== id)
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Candidates</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage and track your recruitment candidates.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <UserPlus size={18} /> Add Candidate
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={addCandidate}
          className="grid gap-4 rounded-2xl border border-gray-200 bg-white p-6 sm:grid-cols-2"
        >
          <h2 className="font-bold sm:col-span-2">New Candidate Details</h2>

          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Candidate name"
            className="rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-indigo-500"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email address"
            className="rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-indigo-500"
          />

          <select
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-sm"
          >
            <option>HR Executive</option>
            <option>Software Developer</option>
            <option>Data Analyst</option>
            <option>Marketing Executive</option>
          </select>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="rounded-xl border border-gray-200 p-3 text-sm"
          >
            <option>Human Resources</option>
            <option>Technology</option>
            <option>Analytics</option>
            <option>Marketing</option>
          </select>

          <div className="flex gap-3 sm:col-span-2">
            <button className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white">
              Save Candidate
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 text-gray-400" size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates..."
            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm"
          >
            {["All", "Applied", "Screening", "Interview", "Offered", "Hired", "Rejected"].map((status) => (
              <option key={status}>{status}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-400">
              <tr>
                <th className="p-4">Candidate</th>
                <th className="p-4">Position</th>
                <th className="p-4">Source</th>
                <th className="p-4">Status</th>
                <th className="p-4">Update Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((candidate) => (
                <tr key={candidate.id} className="border-t border-gray-100">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-sm font-bold text-indigo-600">
                        {getInitials(candidate.name)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{candidate.name}</p>
                        <p className="text-xs text-gray-400">{candidate.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-sm text-gray-600">{candidate.position}</td>
                  <td className="p-4 text-sm text-gray-600">{candidate.source}</td>
                  <td className="p-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(candidate.status)}`}>
                      {candidate.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <select
                      value={candidate.status}
                      onChange={(e) => updateStatus(candidate.id, e.target.value as CandidateStatus)}
                      className="max-w-32 rounded-lg border border-gray-200 p-2 text-xs"
                    >
                      {["Applied", "Screening", "Interview", "Offered", "Hired", "Rejected"].map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => deleteCandidate(candidate.id)}
                      className="text-xs font-semibold text-red-600 hover:text-red-800"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <p className="p-8 text-center text-sm text-gray-500">
            No candidates found.
          </p>
        )}
      </div>
    </div>
  );
}
