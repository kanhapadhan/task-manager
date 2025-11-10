import React from "react";
import { TaskContext } from "./TaskContext";
import type { Task } from "../models/task";
import { useLocalStorage } from "../hooks/useLocalStorage";

interface TaskProviderProps {
  children: React.ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  // const [tasks, setTasks] = React.useState<Task[]>([]);
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);

  const addTask = (task: Task) => {
    setTasks((prevTasks) => [...prevTasks, task]);
  };

  const removeTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  const toggleTaskCompletion = (taskId: string) => {
    // This is a placeholder implementation.
    // Actual implementation would depend on how tasks are stored and managed.
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
    /*
    let currentTaskIndex = tasks.findIndex((task) => task.id === taskId);
    console.log(currentTaskIndex);
    if (currentTaskIndex !== -1) {
      let currentTask = tasks[currentTaskIndex];
      currentTask.completed = !currentTask.completed;
      console.log(tasks[currentTaskIndex]);
      setTasks(tasks);
    }*/
    console.log(`Toggling completion for task with id: ${taskId}`);
  };

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, removeTask, toggleTaskCompletion }}
    >
      {children}
    </TaskContext.Provider>
  );
};
