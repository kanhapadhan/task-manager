import { useTasks } from "../../hooks/useTasks";
import type { Task } from "../../models/task";

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { removeTask, toggleTaskCompletion } = useTasks();
  return (
    <div className={`task-item ${task.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTaskCompletion(task.id)}
      />
      <span className="task-title">{task.title}</span>
      <span className="priority">Priority: {task.priority}</span>
      <p className="task-desc">{task.description}</p>
      <span className="due-date">
        Due: {task.dueDate ? task.dueDate.toDateString() : "No due date"}
      </span>
      <button onClick={() => removeTask(task.id)}>Delete</button>
    </div>
  );
};

export default TaskItem;
