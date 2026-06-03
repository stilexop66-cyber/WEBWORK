import React from "react";
import { notFound } from "next/navigation";
import { getJobById } from "@/actions/job-actions";
import JobEditForm from "@/components/admin/job-edit-form";

interface EditJobPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditJobPage({ params }: EditJobPageProps) {
  const { id } = await params;
  const response = await getJobById(id);

  if (!response.success || !response.job) {
    notFound();
  }

  return (
    <div className="w-full max-w-4xl">
      <JobEditForm job={response.job} />
    </div>
  );
}
