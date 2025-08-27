import { useReducer } from "react";
import { todoReducer, initialState } from "./reducer/todoReducer";
import TodoForm from "./components/TodoForm";
import TodoItem from "./components/TodoItem";
import Filter from "./components/Filter";
import "./styles.css";

export default function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === "COMPLETED") return todo.completed;
    if (state.filter === "INCOMPLETE") return !todo.completed;
    return true;
  });

  return (
    <div className="app">
      <h1>Todo List</h1>
      <TodoForm dispatch={dispatch} />
      <Filter currentFilter={state.filter} dispatch={dispatch} />
      <ul>
        {filteredTodos.map(todo => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
      </ul>
    </div>
  );
}
