import { prisma } from '@/lib/prisma';
import TodoEntry from './TodoEntry';

export type Todo = { id: number; title: string; completed: boolean; };

export default async function TodosPage() {
    const todos: Todo[] = await prisma.todo.findMany();

    return ( <>
        <h1>Meine Todos</h1>
        <ul>
            {todos.map(todo => <TodoEntry key={todo.id} todo={todo} />)}
        </ul>
    </>);
}
