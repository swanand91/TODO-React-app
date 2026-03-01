import { useState } from "react";
import { FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null); // For dialog

  // Add OR Update Task
  const addOrUpdateTask = () => {
    if (task.trim() === "") return;

    if (editId) {
      const updatedTasks = tasks.map((item) =>
        item.id === editId ? { ...item, text: task } : item
      );
      setTasks(updatedTasks);
      setEditId(null);
    } else {
      const newTask = {
        id: Date.now(),
        text: task,
        completed: false,
      };
      setTasks([...tasks, newTask]);
    }

    setTask("");
  };

  // Open Delete Dialog
  const openDeleteDialog = (id) => {
    setDeleteId(id);
  };

  // Confirm Delete
  const confirmDelete = () => {
    const filteredTasks = tasks.filter((item) => item.id !== deleteId);
    setTasks(filteredTasks);
    setDeleteId(null);
  };

  // Cancel Delete
  const cancelDelete = () => {
    setDeleteId(null);
  };

  // Toggle Complete
  const toggleTask = (id) => {
    const updatedTasks = tasks.map((item) =>
      item.id === id ? { ...item, completed: !item.completed } : item
    );
    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (id) => {
    const selectedTask = tasks.find((item) => item.id === id);
    setTask(selectedTask.text);
    setEditId(id);
  };

  // Cancel Edit
  const cancelEdit = () => {
    setEditId(null);
    setTask("");
  };

  // Clear All
  const clearAll = () => {
    setTasks([]);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Todo App</h2>

        <div className="input-section">
          <input
            type="text"
            placeholder="Add a new task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button onClick={addOrUpdateTask}>
            {editId ? "Update" : "Add"}
          </button>

          {editId && (
            <button className="cancel-btn" onClick={cancelEdit}>
              <FaTimes />
            </button>
          )}
        </div>

        {tasks.map((item) => (
          <div key={item.id} className="task">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTask(item.id)}
            />

            <span className={item.completed ? "completed" : ""}>
              {item.text}
            </span>

            <div className="btn-group">
              <button onClick={() => editTask(item.id)}>
                <FaEdit />
              </button>

              <button onClick={() => openDeleteDialog(item.id)}>
                <FaTrash />
              </button>
            </div>
          </div>
        ))}

        {tasks.length > 0 && (
          <button className="clear-btn" onClick={clearAll}>
            Clear All
          </button>
        )}
      </div>

      {/* 🔥 Custom Delete Dialog */}
      {deleteId && (
        <div className="dialog-overlay">
          <div className="dialog-box">
            <p>Are you sure you want to delete this task?</p>
            <div className="dialog-buttons">
              <button onClick={confirmDelete}>Yes</button>
              <button onClick={cancelDelete}>No</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;