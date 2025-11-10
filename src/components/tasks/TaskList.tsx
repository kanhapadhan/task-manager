// display TaskList component
import React from "react";
import type { Task } from "../../models/task";
import TaskItem from "./TaskItem";
import { useTasks } from "../../hooks/useTasks";

const TaskList: React.FC = () => {
  const { tasks } = useTasks();
  // map through tasks and display TaskItem for each task
  return (
    <div className="task-list">
      {tasks.map((task: Task) => (
        <TaskItem task={task} key={task.id} />
      ))}
    </div>
  );
};

export default TaskList;
