"use client";

import { Candidate } from "@/lib/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "./status-badge";
import Link from "next/link";
import { Trash2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

interface CandidateTableProps {
  candidates: Candidate[];
  onDelete?: (id: string) => Promise<void>;
}

export function CandidateTable({ candidates, onDelete }: CandidateTableProps) {
  const router = useRouter();
  const { toast } = useToast();

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      const res = await fetch(`/api/candidates/${id}`, { method: "DELETE" });
      const data = await res.json();

      if (!data.success) {
        toast({
          title: "Error",
          description: "Failed to delete candidate",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Success",
        description: "Candidate deleted successfully",
      });

      if (onDelete) {
        await onDelete(id);
      } else {
        router.refresh();
      }
    } catch (error) {
      console.error("Error deleting candidate:", error);
      toast({
        title: "Error",
        description: "An error occurred while deleting the candidate",
        variant: "destructive",
      });
    }
  };

  if (candidates.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No candidates found. <Link href="/candidates/new" className="text-blue-500 hover:underline">Add one now</Link>
      </div>
    );
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Position</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Application Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {candidates.map((candidate) => (
            <TableRow key={candidate.id}>
              <TableCell className="font-medium">{candidate.name}</TableCell>
              <TableCell>{candidate.email}</TableCell>
              <TableCell>{candidate.position}</TableCell>
              <TableCell>
                <StatusBadge status={candidate.status} />
              </TableCell>
              <TableCell>{new Date(candidate.applicationDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <Link href={`/candidates/${candidate.id}`}>
                    <Button variant="outline" size="sm">
                      <Edit className="w-4 h-4" />
                    </Button>
                  </Link>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDelete(candidate.id, candidate.name)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
