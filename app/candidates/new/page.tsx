"use client";

import { CandidateForm } from "@/components/candidates/candidate-form";

export default function AddCandidatePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Add New Candidate</h1>
        <p className="text-gray-600 mt-2">Fill in the candidate details below</p>
      </div>

      <div className="max-w-4xl">
        <CandidateForm />
      </div>
    </div>
  );
}
