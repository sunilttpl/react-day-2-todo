import TodoItem from "./TodoItem";

function TodoList({ todos, onDeleteTodo, onToggleTodo, onEditTodo }) {
  if (todos.length === 0) {
    return <p>Koi task nahi hai</p>;
  }

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDeleteTodo={onDeleteTodo}
          onToggleTodo={onToggleTodo}
          onEditTodo={onEditTodo}
        />
      ))}
    </div>
  );
}

export default TodoList;