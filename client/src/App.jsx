import { useState, useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/tasks");
        if (!response.ok) throw new Error("Failed to fetch");
        const data = await response.json();
        setTasks(data);
      } catch (error) {
        console.log("Error fetching data:", error);
      }
    };
    fetchTasks();
  }, []);

  const handleAddTask = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTask }),
      });
      if (response.ok) {
        const data = await response.json();
        setTasks((prev) => [...prev, data]);
      } else {
        console.error("Failed to add task to server");
      }
    } catch (error) {
      console.error("Error adding task", error);
    }
    setNewTask("");
  };

  const handleChangeStatus = async (id, isComplete) => {
    try {
      const response = await fetch(`http://localhost:3000/api/tasks/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ is_complete: !isComplete }),
      });
      if (response.ok) {
        const updatedTask = await response.json();
        setTasks((prev) =>
          prev.map((task) => (task.id === id ? updatedTask : task)),
        );
      } else {
        console.error("Failed to update task status on server");
      }
    } catch (error) {
      console.error("Error changing status:", error);
    }
  };

  return (
    <>
      <h1>Task Manager</h1>
      <input
        type="text"
        placeholder="Task name"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={() => handleAddTask()}>Add</button>

      <h2>Tasks List</h2>
      <div>
        <ul>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                textDecoration: task.is_complete ? "line-through" : "none",
              }}
            >
              {task.title} -{" "}
              <strong>{task.is_complete ? "Complete" : "Pending"}</strong>
              <button
                style={{ marginLeft: "10px" }}
                onClick={() => handleChangeStatus(task.id, task.is_complete)}
              >
                Toggle Status
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
