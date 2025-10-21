import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, clearAll } from "../redux/todoSlice";

function TodoList() {
  const [text, setText] = useState("");
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const handleAdd = () => {
    // if (text !== "") {
      dispatch(addTodo(text));
      setText("");
    // }
  };

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };

  return (
    <div>
      <h2>Todo List</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={handleAdd}>Add</button>
      <button onClick={() => dispatch(clearAll())}>Clear</button>

      <ol>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleDelete(todo.id)}>X</button>
          </li>
        ))}
      </ol>
    </div>

    
  );
}

export default TodoList;
