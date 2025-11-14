"use client";

import CreateCategoryForm from "@/components/forms/CreateCategoryForm";

export default function CreateCategory() {
  return (
    <div className="flex flex-col gap-5 p-5 bg-card rounded max-h-52 overflow-y-auto">
      <h1 className="text-lg font-semibold">
        Criar uma nova categoria
      </h1>
      <CreateCategoryForm />
    </div>
  );
}

