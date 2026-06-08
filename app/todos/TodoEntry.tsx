"use client";
import { type Todo } from './page';
import { useState } from 'react';
import { updateTodo } from '@/lib/actions';

export default function TodoEntry ({ todo }: { todo: Todo }) {

    // Achtung - so nicht sinnvoll, da Todos nicht geändert werden können
    const [ state, setState ] = useState(todo.completed);
    return (
        <li>
            <input type="checkbox" checked={state} onChange={
                async e => { setState (e.target.checked);
                       await updateTodo ( { id: todo.id, completed: e.target.checked });
                     }
                }/>
            &nbsp; {todo.title}
        </li>
    );

}
