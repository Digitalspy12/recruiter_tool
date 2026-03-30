"use client";

import { useEffect, useState } from "react";
import { Candidate } from "@/lib/types";
import { CandidateForm } from "@/components/candidates/candidate-form";
import { useParams } from "next/navigation";

export default function EditCandidatePage() {
  const params = useParams();
  const id = params.id as string;
  const [candidate, setCandidate] = useState<Candidate | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCandidate() {
      try {
        const res = await fetch(`/api/candidates/${id}`);
        const data = await res.json();
        setCandidate(data.data || null);
      } catch (error) {
        console.error("Error fetching candidate:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchCandidate();
  }, [id]);

  if (loading) {
    return <div className="py-8 text-center">Loading...</div>;
  }

  if (!candidate) {
    return <div className="py-8 text-center text-red-500">Candidate not found</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Edit Candidate</h1>
        <p className="text-gray-600 mt-2">Update candidate information</p>
      </div>

      <div className="max-w-4xl">
        <CandidateForm candidate={candidate} />
      </div>
    </div>
  );
}
