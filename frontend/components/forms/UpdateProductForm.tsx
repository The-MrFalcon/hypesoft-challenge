"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

import { useCategories } from "@/hooks/useCategories";
import { useUpdateProduct } from "@/hooks/useProducts";
import { Product } from "@/types/index";

// Zod schema
const productSchema = z.object({
  name: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  description: z.string().min(2, "A descrição deve ter pelo menos 2 caracteres."),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "O preço deve ser um número maior que 0.",
  }),
  categoryId: z.string().min(1, "Selecione uma categoria."),
  stock: z.string().refine((val) => Number.isInteger(Number(val)) && Number(val) >= 0, {
    message: "O estoque deve ser um número inteiro maior ou igual a 0.",
  }),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface EditProductFormProps {
  product: Product;
  onSuccess?: () => void;
}

export function UpdateProductForm({ product, onSuccess }: EditProductFormProps) {
  const { mutate } = useUpdateProduct();
  const { data: categories = [] } = useCategories();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      categoryId: product.categoryId.toString(),
      stock: product.stock.toString(),
    },
  });

  function onSubmit(values: ProductFormValues) {
    const payload = {
      ...values,
      price: parseFloat(values.price),
      categoryId: parseInt(values.categoryId, 10),
      stock: parseInt(values.stock, 10),
    };

    mutate(
      { id: product.id ?? 0, ...payload },
      {
        onSuccess: () => {
          toast.success("Produto atualizado com sucesso!");
          if (onSuccess) onSuccess();
        },
        onError: () => toast.error("Falha ao atualizar produto."),
      }
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-4 w-full max-w-2xl bg-white p-6 rounded-2xl shadow-sm"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Nome do produto" className="bg-zinc-300" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Descrição</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Descrição do produto" className="bg-zinc-300" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Preço</FormLabel>
              <FormControl>
                <Input {...field} placeholder="10.50" className="bg-zinc-300" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="stock"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Estoque</FormLabel>
              <FormControl>
                <Input {...field} placeholder="15" className="bg-zinc-300" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="categoryId"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel>Categoria</FormLabel>
              <FormControl>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="bg-zinc-300 w-full">
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="col-span-2 flex justify-center mt-4">
          <Button type="submit" className="rounded-full w-2/4 mx-24">
            Atualizar Produto
          </Button>
        </div>
      </form>
    </Form>
  );
}

export default UpdateProductForm;
