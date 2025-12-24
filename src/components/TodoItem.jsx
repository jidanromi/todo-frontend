import { useState } from "react";

function TodoItem({ task, onUpdate, onDelete }) {
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);

    const save = () => {
        if (!title.trim()) return;

        onUpdate(task.id, {
            title,
            isCompleted: task.isCompleted
        });
        setEditing(false);
    };

    return (
        <div className={`todo-item ${task.isCompleted ? "done" : ""}`}>
            {editing ? (
                <input
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    onBlur={save}
                    onKeyDown={e => e.key === "Enter" && save()}
                    autoFocus
                />
            ) : (
                <span onClick={() => setEditing(true)}>
                    {task.title}
                </span>
            )}

            <div>
                <button
                    onClick={() =>
                        onUpdate(task.id, {
                            title: task.title,
                            isCompleted: !task.isCompleted
                        })
                    }
                >
                    ✔
                </button>

                <button onClick={() => onDelete(task.id)}>❌</button>
            </div>
        </div>
    );
}

export default TodoItem;
