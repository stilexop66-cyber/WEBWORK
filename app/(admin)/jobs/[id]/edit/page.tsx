import React from "react";
import { notFound } from "next/navigation";
import { getJobById } from "@/actions/job-actions";
import JobEditForm from "@/components/admin/job-edit-form";

interface JobEditPageProps {
  params: Promise<{ id: string }>;
}

export default async function JobEditPage({ params }: JobEditPageProps) {
  const { id } = await params;
  const response = await getJobById(id);

  if (!response.success || !response.job) {
    notFound();
  }

  return <JobEditForm job={response.job} />;
}
