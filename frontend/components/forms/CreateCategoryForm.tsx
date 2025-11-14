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

import { useCreateCategory } from "@/hooks/useCategories";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

// Zod schema
const categorySchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

export function CreateCategoryForm() {
  const { mutate } = useCreateCategory();
  const router = useRouter();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: "",
    },
  });

  function onSubmit(values: CategoryFormValues) {
    mutate(values, {
      onSuccess: () => {
        toast.success("Categoria criada com sucesso!");
        router.push("/categories");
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
            <FormItem className="col-span-2">
              <FormLabel>Nome</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  placeholder="Nome da categoria"
                  className="bg-zinc-300"
                  required
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="col-span-2 rounded-full w-3/4 mx-auto "
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? "Criando..." : "Criar Categoria"}
        </Button>
      </form>
    </Form>
  );
}

export default CreateCategoryForm;
