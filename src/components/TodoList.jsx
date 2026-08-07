import TodoItem from "./TodoItem";

function TodoList() {
    return (
         <div>
            {todos.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                />
            ))}
        </div>
    );
}

export default TodoList;