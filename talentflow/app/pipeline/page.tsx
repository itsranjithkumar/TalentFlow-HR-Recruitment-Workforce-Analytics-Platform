
"use client";

import { useState } from "react";
import { initialCandidates } from "@/lib/data";
import { CandidateStatus } from "@/types";

const stages: CandidateStatus[] = [
  "Applied",
  "Screening",
  "Interview",
  "Offered",
  "Hired",
];

export default function PipelinePage() {
  const [candidates, setCandidates] = useState(initialCandidates);

  function moveCandidate(id: string, status: CandidateStatus) {
    setCandidates((previous) =>
      previous.map((candidate) =>
        candidate.id === id ? { ...candidate, status } : candidate
      )
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recruitment Pipeline</h1>
        <p className="mt-1 text-sm text-gray-500">
          Track candidate progress across recruitment stages.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        {stages.map((stage) => {
          const stageCandidates = candidates.filter((c) => c.status === stage);

          return (
            <div key={stage} className="min-h-80 rounded-2xl border border-gray-200 bg-gray-50 p-3">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-800">{stage}</h2>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-bold text-gray-600">
                  {stageCandidates.length}
                </span>
              </div>

              <div className="space-y-3">
                {stageCandidates.map((candidate) => (
                  <div key={candidate.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                    <p className="text-sm font-bold text-gray-900">{candidate.name}</p>
                    <p className="mt-1 text-xs text-gray-500">{candidate.position}</p>
                    <p className="mt-3 text-xs text-gray-400">{candidate.source}</p>

                    <select
                      value={candidate.status}
                      onChange={(e) => moveCandidate(candidate.id, e.target.value as CandidateStatus)}
                      className="mt-3 w-full rounded-lg border border-gray-200 p-2 text-xs"
                    >
                      {stages.concat("Rejected").map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                ))}

                {stageCandidates.length === 0 && (
                  <p className="rounded-xl border border-dashed border-gray-300 p-4 text-center text-xs text-gray-400">
                    No candidates
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
