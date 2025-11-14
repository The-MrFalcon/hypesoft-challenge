"use client";

import UpdateCategoryForm from "@/components/forms/UpdateCategoryForm";
import { useCategories } from "@/hooks/useCategories";
import { useRouter, useParams } from "next/navigation";

export default function UpdateCategory() {
  const { id } = useParams<{ id: string }>();
  const { data: categories } = useCategories();
  const router = useRouter();

  // Encontrar a categoria pelo id
  const category = categories?.find((c) => c.id === Number(id));

  if (!category) return <p>Category not found.</p>;
  return (
    <div className="bg-card p-9 rounded h-56">
      <h1 className="text-2xl font-bold mb-4">Editar Categoria</h1>
      <UpdateCategoryForm
        category={category}
        onSuccess={() => router.push("/categories")}
      />
    </div>
  );
}
