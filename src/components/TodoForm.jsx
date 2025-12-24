import { useState } from "react";

function TodoForm({ onAdd }) {
    const [title, setTitle] = useState("");

    const submit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAdd(title);
        setTitle("");
    };

    return (
        <form onSubmit={submit} className="todo-form">
            <input
                placeholder="Tambah task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <button>Add</button>
        </form>
    );
}

export default TodoForm;
