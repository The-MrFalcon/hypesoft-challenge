"use client";

import { useDeleteProduct, useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Loader from "@/components/ui/loader";
import { toast } from "sonner";
import { PlusCircle } from "lucide-react";

export default function ListProducts() {
  const { data: products, isLoading, error } = useProducts();
  const { data: categories = [] } = useCategories();
  const { mutate: deleteProductMutate } = useDeleteProduct();

  if (isLoading) return <Loader />;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  if (!products || products.length === 0)
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-500">
        <p>Nenhum produto foi encontrado</p>
        <Button
          asChild
          className="mt-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white"
        >
          <Link href="/products/new">Criar Produto</Link>
        </Button>
      </div>
    );

  const getCategoryName = (id: number) =>
    categories.find((cat) => cat.id === id)?.name || "Sem categoria atribuída";

  const handleDelete = (id: number) => {
    toast.info("Tem certeza que deseja deletar este produto?", {
      action: {
        label: "Deletar",
        onClick: () => {
          deleteProductMutate(id.toString(), {
            onSuccess: () => toast.success("Produto deletado com sucesso!"),
            onError: () => toast.error("Erro ao deletar produto."),
          });
        },
      },
    });
  };

  return (
    <div className="relative p-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 border-b border-zinc-300 pb-4">
        <h1 className="text-3xl font-bold text-zinc-800 tracking-tight">
          Produtos
        </h1>
        <Link href="/products/new">
          <Button className="flex items-center gap-2 rounded-full px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white transition-all">
            <PlusCircle size={18} />
            Nova Produto
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {products.map((product) => (
          <Card
            key={product.id}
            className="hover:shadow-lg transition-shadow border border-gray-200"
          >
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {product.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <p>
                {product.description} - {getCategoryName(product.categoryId)}
              </p>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">R${product.price}</Badge>
                <Badge variant="outline">Estoque: {product.stock}</Badge>
              </div>
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="default" size="sm" asChild>
                  <Link href={`/products/${product.id}/update`}>
                    Editar Produto
                  </Link>
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => product.id && handleDelete(product.id)}
                >
                  Deletar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
