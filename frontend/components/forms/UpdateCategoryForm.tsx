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
import { Input } from "@/components/ui/input";

import { useUpdateCategory } from "@/hooks/useCategories";
import { Category } from "@/types/index";

const categorySchema = z.object({
  name: z.string().min(2, {
    message: "O nome deve ter pelo menos 2 caracteres.",
  }),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface UpdateCategoryFormProps {
  category: Category;
  onSuccess?: () => void;
}

export function UpdateCategoryForm({
  category,
  onSuccess,
}: UpdateCategoryFormProps) {
  const { mutate } = useUpdateCategory();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      name: category.name || "",
    },
  });

  function onSubmit(values: CategoryFormValues) {
    mutate(
      { id: category.id, name: values.name },
      {
        onSuccess: () => {
          toast.success("Categoria atualizada com sucesso!");
          if (onSuccess) onSuccess();
        },
        onError: () => {
          toast.error("Erro ao atualizar categoria. Tente novamente.");
        },
      }
    );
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
          disabled={form.formState.isSubmitting}
          className="col-span-2 rounded-full w-2/4 mx-24"
        >
          {form.formState.isSubmitting
            ? "Atualizando..."
            : "Atualizar Categoria"}
        </Button>
      </form>
    </Form>
  );
}

export default UpdateCategoryForm;
