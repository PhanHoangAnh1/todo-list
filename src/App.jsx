import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  addTodo,
  updateTodo,
  deleteTodo,
  toggleStatus,
} from "./store";

export default function App() {
  const todos = useSelector((state) => state.todos.items);
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // Modal confirm delete
  const [showConfirm, setShowConfirm] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Add task
  const handleAdd = () => {
    if (!title.trim()) return;
    const now = new Date().toISOString();
    dispatch(
      addTodo({
        id: Date.now(),
        title,
        content,
        status: "pending",
        createdAt: now,
        updatedAt: now,
      })
    );
    setTitle("");
    setContent("");
  };

  // Save edit
  const handleSave = (id) => {
    const task = todos.find((t) => t.id === id);
    if (!task) return;
    dispatch(
      updateTodo({
        ...task,
        title: editTitle,
        content: editContent,
        updatedAt: new Date().toISOString(),
      })
    );
    setEditingId(null);
  };

  // Delete confirm
  const confirmDelete = (task) => {
    setTaskToDelete(task);
    setShowConfirm(true);
  };
  const handleDelete = () => {
    if (taskToDelete) {
      dispatch(deleteTodo(taskToDelete.id));
    }
    setTaskToDelete(null);
    setShowConfirm(false);
  };

  return (
    <div className="app">
      <div className="todo-container">
        <h2 className="title">Your To Do</h2>

        {/* Input add */}
        <div className="input-group">
          <input
            type="text"
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            type="text"
            placeholder="Content..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button onClick={handleAdd}>+</button>
        </div>

        {/* List */}
        <ul className="task-list">
          {todos.map((task) => (
            <li key={task.id} className="task-item">
              <div className="left">
                <input
                  type="checkbox"
                  checked={task.status === "done"}
                  onChange={() => dispatch(toggleStatus(task.id))}
                />

                {editingId === task.id ? (
                  <div className="edit-box">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <input
                      type="text"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                    />
                  </div>
                ) : (
                  <div className="text-box">
                    <span
                      className={task.status === "done" ? "completed" : ""}
                      onDoubleClick={() => {
                        setEditingId(task.id);
                        setEditTitle(task.title);
                        setEditContent(task.content);
                      }}
                    >
                      {task.title} - {task.content}
                    </span>
                    <small className="meta">
                      Created: {new Date(task.createdAt).toLocaleString("en-GB")} | 
                      Updated: {new Date(task.updatedAt).toLocaleString("en-GB")}
                    </small>
                  </div>
                )}
              </div>

              <div className="task-actions">
                {editingId === task.id ? (
                  <button onClick={() => handleSave(task.id)}>Save</button>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(task.id);
                      setEditTitle(task.title);
                      setEditContent(task.content);
                    }}
                  >
                    ✎
                  </button>
                )}
                <button onClick={() => confirmDelete(task)}>✕</button>
              </div>
            </li>
          ))}
        </ul>

        <div className="footer">
          <p>Remaining todos: {todos.filter((t) => t.status !== "done").length}</p>
          <small>
            “Doing what you love is the cornerstone of abundance in life.”
          </small>
        </div>
      </div>

      {/* Modal confirm */}
      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Delete</h3>
            <p>
              Delete task: <b>{taskToDelete?.title}</b> ?
            </p>
            <div className="modal-buttons">
              <button onClick={handleDelete}>Delete</button>
              <button onClick={() => setShowConfirm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
