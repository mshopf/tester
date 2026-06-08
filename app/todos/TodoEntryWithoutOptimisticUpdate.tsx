"use client";
import { type Todo } from './page';
import { updateTodo } from '@/lib/actions';

export default function TodoEntry ({ todo }: { todo: Todo }) {

    return (
        <li>
            <input type="checkbox" checked={todo.completed} onChange={e => updateTodo (todo.id, e.target.checked)}/>
            &nbsp; {todo.title}
        </li>
    );

}
