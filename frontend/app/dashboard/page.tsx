"use client";

import { ProductsByCategoryChart } from "@/components/charts/dashboardCharts";
import Loader from "@/components/ui/loader";
import { useDashboard } from "@/hooks/useDashboard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PackageSearch, DollarSign, AlertTriangle } from "lucide-react";

export default function DashboardPage() {
  const { totalProducts, totalStockValue, lowStock, isLoading, isError } = useDashboard();

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">
        Erro ao carregar os dados do dashboard.
      </p>
    );

  return (
    <div className="p-4 space-y-10 w-full">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4 border-b border-zinc-300 pb-4">
        <h1 className="text-3xl font-bold text-zinc-800 tracking-tight">
          Dashboard
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-md transition-all border border-zinc-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-zinc-600 text-lg font-semibold">
              Total de Produtos
            </CardTitle>
            <PackageSearch className="text-purple-700" size={24} />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-zinc-800">
              {totalProducts}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-all border border-zinc-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-zinc-600 text-lg font-semibold">
              Valor Total em Estoque
            </CardTitle>
            <DollarSign className="text-green-600" size={24} />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-zinc-800">
              R${totalStockValue}
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-all border border-zinc-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-zinc-600 text-lg font-semibold">
              Produtos com Baixo Estoque
            </CardTitle>
            <AlertTriangle className="text-yellow-500" size={24} />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-zinc-800">
              {Array.isArray(lowStock) ? lowStock.length : lowStock}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="border border-zinc-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-zinc-700">
            Produtos por Categoria
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full h-[400px]">
            <ProductsByCategoryChart />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
