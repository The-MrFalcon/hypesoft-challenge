"use client";

import { useParams, useRouter } from "next/navigation";
import { useProducts } from "@/hooks/useProducts";
import { UpdateProductForm } from "@/components/forms/UpdateProductForm";

export default function UpdateProduct() {
  const { id } = useParams<{ id: string }>();
  const { data: products } = useProducts();
  const router = useRouter();

  // Encontrar o produto pelo id
  const product = products?.find(
    (p) => p.id === Number(id)
  );

  if (!product) return <p>Produto não encontrado</p>;

  return (
    <div className="p-4 bg-card rounded h-full">
      <h1 className="text-2xl font-bold mb-4">
        Editar Produto
      </h1>
      <UpdateProductForm
        product={product}
        onSuccess={() => router.push("/products")}
      />
    </div>
  );
}

