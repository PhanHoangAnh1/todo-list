import { configureStore, createSlice } from "@reduxjs/toolkit";

// Lưu xuống localStorage
const saveState = (state) => {
  try {
    localStorage.setItem("todos", JSON.stringify(state));
  } catch (err) {
    console.error("Save error:", err);
  }
};

// Load từ localStorage
const loadState = () => {
  try {
    const data = localStorage.getItem("todos");
    return data ? JSON.parse(data) : { items: [] };
  } catch (err) {
    console.error("Load error:", err);
    return { items: [] };
  }
};

const todoSlice = createSlice({
  name: "todos",
  initialState: loadState(),
  reducers: {
    addTodo: (state, action) => {
      state.items.push(action.payload);
    },
    updateTodo: (state, action) => {
      const idx = state.items.findIndex((t) => t.id === action.payload.id);
      if (idx !== -1) state.items[idx] = action.payload;
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },
    toggleStatus: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) {
        todo.status = todo.status === "done" ? "pending" : "done";
        todo.updatedAt = new Date().toISOString();
      }
    },
  },
});

export const { addTodo, updateTodo, deleteTodo, toggleStatus } =
  todoSlice.actions;

const store = configureStore({
  reducer: { todos: todoSlice.reducer },
});

// Mỗi lần state thay đổi thì lưu xuống localStorage
store.subscribe(() => {
  saveState(store.getState().todos);
});

export default store;
