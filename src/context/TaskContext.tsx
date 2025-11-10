import React from "react";
import { type Task } from "../models/task";

interface TaskContextType {
  tasks: Task[];
  addTask: (task: Task) => void;
  removeTask: (taskId: string) => void;
  toggleTaskCompletion: (taskId: string) => void;
}

export const TaskContext = React.createContext<TaskContextType | null>(null);
