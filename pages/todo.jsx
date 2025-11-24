import { useState, useEffect } from "react";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [priority, setPriority] = useState("LOW");

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      text: input,
      priority: priority,
    };

    setTodos([...todos, newTodo]);
    setInput("");
    setPriority("LOW");
  };

  const updatePriority = (index, newPriority) => {
    const updated = [...todos];
    updated[index].priority = newPriority;
    setTodos(updated);
  };

  return (
    <div>
      <h2>Todo App with Priority</h2>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a task..."
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>

      <button onClick={addTodo}>Add</button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <span
              style={{
                color:
                  todo.priority === "HIGH"
                    ? "red"
                    : todo.priority === "MEDIUM"
                    ? "orange"
                    : "green",
                fontWeight: "bold",
              }}
            >
              [{todo.priority}]
            </span>{" "}
            {todo.text}

            <select
              value={todo.priority}
              onChange={(e) => updatePriority(index, e.target.value)}
            >
              <option value="LOW">LOW</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="HIGH">HIGH</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
}