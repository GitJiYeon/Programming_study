import TodoItem from "./TodoItem";
import TodoItemEmpty from "./TodoItemEmpty.jsx";

export default function TodoList({ todos, ...rest}) {
  const safeTodos = Array.isArray(todos) ? todos : [];
  return (
    <ul className="todo__list">
      {/* todo에 값이 없으면, TodoItemEmpty  */}
      {safeTodos.length === 0 && <TodoItemEmpty />}
      {/* todos에 값이 있으면, TodoItem에 todo에 넣자 */}
      {safeTodos.length > 0 && 
        safeTodos.map((todo) => 
        <TodoItem key={todo.id} todo={todo} {...rest}/>) }
    </ul>
  );
}