"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateTodo (id: number, completed: boolean) {
    // TODO: parameter überprüfen!!!
    await prisma.todo.update({
        where: { id },
        data: { completed }
    });
    revalidatePath('/todos');
}
