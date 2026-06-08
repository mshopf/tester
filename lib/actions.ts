"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const UpdateTodoSchema = z.object({
    id: z.number().int().positive(),
    completed: z.boolean()
});
type UpdateTodo = z.infer<typeof UpdateTodoSchema>;

export async function updateTodo (data: UpdateTodo) {

    const { id, completed } = UpdateTodoSchema.parse(data);

    await prisma.todo.update({
        where: { id },
        data: { completed }
    });
    revalidatePath('/todos');
}
