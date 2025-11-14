"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { useCategories } from "@/hooks/useCategories";
import { useCreateProduct } from "@/hooks/useProducts";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Zod schema
const productSchema = z.object({
  name: z.string().min(2),
  description: z.string().min(2),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0),
  categoryId: z.string().min(1),
  stock: z
    .string()
    .refine((val) => Number.isInteger(Number(val)) && Number(val) >= 0),
});

type ProductFormValues = z.infer<typeof productSchema>;

export function CreateProductForm() {
  const { mutate } = useCreateProduct();
  const router = useRouter();

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      description: "",
      price: "",
      categoryId: "",
      stock: "",
    },
  });

  const { data: categories = [] } = useCategories();

  function onSubmit(values: ProductFormValues) {
    const payload = {
      ...values,
      price: parseFloat(values.price),
      categoryId: parseInt(values.categoryId, 10),
      stock: parseInt(values.stock, 10),
    };
    mutate(payload, {
      onSuccess: () => {
        toast.success("Produto criado com sucesso!");
        router.push("/products");
      },
    });
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full max-w-md grid grid-cols-2 gap-4 justify-center"
      >
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Nome do produto"
                  className="bg-zinc-300"
                  required
                />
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
                <Input
                  {...field}
                  placeholder="Descrição do produto"
                  className="bg-zinc-300"
                  required
                />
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
                <Input
                  {...field}
                  placeholder="10"
                  className="bg-zinc-300"
                  required
                />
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
                <Input
                  {...field}
                  placeholder="15"
                  className="bg-zinc-300"
                  required
                />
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
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  required
                >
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
        <Button className="col-span-2 rounded-full w-2/4 mx-24" type="submit">
          Criar Produto
        </Button>
      </form>
    </Form>
  );
}

export default CreateProductForm;
