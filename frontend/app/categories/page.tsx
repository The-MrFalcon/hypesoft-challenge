"use client";

import { useCategories, useDeleteCategory } from "@/hooks/useCategories";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Loader from "@/components/ui/loader";
import { toast } from "sonner";
import { PlusCircle } from "lucide-react";

export default function ListCategories() {
  const { data: categories, isLoading, error } = useCategories();
  const { mutate: deleteCategoryMutate } = useDeleteCategory();

  if (isLoading) return <Loader />;
  if (error instanceof Error) return <p>Error: {error.message}</p>;

  if (!categories || categories.length === 0)
    return (
      <div className="flex flex-col items-center justify-center p-6 text-gray-600">
        <p className="mb-4 text-center">Nenhuma categoria encontrada.</p>
        <Link href="/categories/new">
          <Button className="flex items-center gap-2">
            <PlusCircle size={18} />
            Criar Categoria
          </Button>
        </Link>
      </div>
    );

  const handleDelete = (id: number) => {
    toast.warning("Tem certeza que deseja excluir?", {
      description: "Essa ação não pode ser desfeita.",
      action: {
        label: "Excluir",
        onClick: () => {
          deleteCategoryMutate(id.toString(), {
            onSuccess: () => {
              toast.success("Categoria excluída com sucesso!");
            },
            onError: () => {
              toast.error("Erro ao excluir a categoria.");
            },
          });
        },
      },
    });
  };

  return (
    <div className="p-4">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 border-b border-zinc-300 pb-4">
        <h1 className="text-3xl font-bold text-zinc-800 tracking-tight">
          Categorias
        </h1>
        <Link href="/categories/new">
          <Button className="flex items-center gap-2 rounded-full px-5 py-2.5 bg-purple-700 hover:bg-purple-800 text-white transition-all">
            <PlusCircle size={18} />
            Nova Categoria
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 justify-items-center">
        {categories.map((category) => (
          <Card
            key={category.id}
            className="hover:shadow-lg transition-shadow border border-gray-200"
          >
            <CardHeader>
              <CardTitle className="text-lg font-semibold">
                {category.name}
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Badge variant="secondary">ID: {category.id}</Badge>
              <div className="flex justify-end gap-2 mt-2">
                <Button variant="default" size="sm" asChild>
                  <Link href={`/categories/${category.id}/update`}>Editar</Link>
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(category.id)}
                >
                  Excluir
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
