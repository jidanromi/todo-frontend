import TodoItem from "./TodoItem";

function TodoList({ tasks, onUpdate, onDelete }) {
    if (tasks.length === 0) {
        return <p className="empty">Tidak ada task</p>;
    }

    return (
        <>
            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    task={task}
                    onUpdate={onUpdate}
                    onDelete={onDelete}
                />
            ))}
        </>
    );
}

export default TodoList;
