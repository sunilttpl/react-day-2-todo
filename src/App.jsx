import {useState} from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
     const [todos, setTodos] = useState([]);

    return (
        <div>
            <h1>My Todo App</h1>

            <TodoForm />

            <TodoList todos={todos} />
        </div>
    );
}

export default App;