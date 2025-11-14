"use client";

import { useDashboard } from "@/hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/types/index";

export default function LowStock() {
  const { lowStock: lowStockQuery } = useDashboard();

  return (
    <Card className="w-full max-w-md mx-auto mt-6 border border-zinc-200 shadow-sm">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-zinc-800">
          Produtos com Baixo Estoque
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {Array.isArray(lowStockQuery) && lowStockQuery.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {lowStockQuery.map((product: Product) => (
              <li
                key={product.id}
                className="flex justify-between items-center p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl hover:shadow transition-shadow"
              >
                <span className="font-medium text-zinc-800 dark:text-zinc-200">
                  {product.name}
                </span>
                <Badge
                  variant={product.stock <= 5 ? "destructive" : "secondary"}
                  className="text-sm"
                >
                  {product.stock} em estoque
                </Badge>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-zinc-500 dark:text-zinc-400">
            Nenhum produto com baixo estoque encontrado.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
