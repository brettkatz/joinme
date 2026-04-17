"use client";

import { Header } from "@/components/layout/Header";
import { CreatePlanForm } from "@/components/plan/CreatePlanForm";

export default function CreatePage() {
  return (
    <>
      <Header title="New plan" back />
      <main className="px-5 py-4">
        <CreatePlanForm />
      </main>
    </>
  );
}
