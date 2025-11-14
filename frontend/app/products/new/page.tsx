"use client";

import CreateProductForm from "@/components/forms/CreateProductForm";

export default function CreateProduct() {
  return (
    <div className="flex flex-col gap-5 py-5 bg-card p-9 rounded h-full">
      <h2 className="text-lg font-semibold">Criar um produto novo</h2>
      <CreateProductForm />
    </div>
  );
}

