import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "nanoid";

const initialState = {
  tasks: [
    {
      id: 1,
      description: "Learn Redux Toolkit",
      isDone: false,
    },
    {
      id: 2,
      description: "Practice React Router",
      isDone: true,
    },
    {
      id: 3,
      description: "Build a Task Manager",
      isDone: false,
    },
    {
      id: 4,
      description: "Review React Hooks",
      isDone: true,
    },
    {
      id: 5,
      description: "Practice Bootstrap",
      isDone: false,
    },
  ],
};

//creating slice
const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks = [...state.tasks, { ...action.payload, id: nanoid() }];
    },
    DeleteTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
    EditTask: (state, action) => {
      state.tasks = state.tasks.map((task) =>
        task.id == action.payload.id ? action.payload : task,
      );
    },
  },
});

export const { addTask, DeleteTask, EditTask } = taskSlice.actions;
export default taskSlice.reducer;
