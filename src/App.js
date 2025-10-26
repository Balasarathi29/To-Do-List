import React, { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editedTask, setEditedTask] = useState("");

  const addTask = () => {
    if (task.trim()) {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditedTask(tasks[index]);
  };

  const saveEdit = () => {
    const updatedTasks = tasks.map((task, index) =>
      index === editIndex ? editedTask : task
    );
    setTasks(updatedTasks);
    setEditIndex(null);
    setEditedTask("");
  };

  return (
    <div className="app">
      <h1>To-Do List</h1>
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
      <div className="list">

        {tasks.map((task, index) => (
          <li key={index}>
            {editIndex === index ? (
              <input
                type="text"
                value={editedTask}
                onChange={(e) => setEditedTask(e.target.value)}
              />
            ) : (
              <span className="task-text">{task}</span>
            )}
            <div className="btn">
              <div>
                <button onClick={() => deleteTask(index)}>Delete</button>
              </div>
              <div>
                <button
                  onClick={
                    editIndex === index ? saveEdit : () => startEdit(index)
                  }
                >
                  {editIndex === index ? "Save" : "Edit"}
                </button>
              </div>
            </div>
          </li>
        ))}
      </div>
      </ul>
    </div>
  );
}

export default App;
