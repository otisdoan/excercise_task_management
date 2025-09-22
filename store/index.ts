import { configureStore } from "@reduxjs/toolkit";
import { loadTasks } from "../utils/storage";
import tasksReducer from "./tasksSlice";

const loadInitialState = async () => {
  const savedTasks = await loadTasks();
  return {
    tasks: {
      tasks: savedTasks,
    },
  };
};

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

loadInitialState().then((initialState) => {
  store.dispatch({ type: "tasks/setTasks", payload: initialState.tasks.tasks });
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
