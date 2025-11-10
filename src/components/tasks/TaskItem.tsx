import { useTasks } from "../../hooks/useTasks";
import type { Task } from "../../models/task";
import { icons } from "./TaskIcons";
import "./TaskItem.css";

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const { removeTask, toggleTaskCompletion } = useTasks();

  // For a simple comparison, we'll set the time of the due date to midnight
  let dueDate: Date | undefined;
  let isOverdue: boolean = false;
  let overdueClass: string = "";
  let dueDateText = "No Due Date";

  if (task.dueDate) {
    dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    const today = new Date();
    // Set today's time to midnight for consistent comparison
    today.setHours(0, 0, 0, 0);

    isOverdue = !task.completed && dueDate < today;
    overdueClass = isOverdue ? "overdue" : "";
    dueDateText = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(dueDate);
  }

  const completedClass = task.completed ? "completed" : "";
  const priorityClass = task.priority.toLowerCase();

  return (
    <div className={`task-item ${completedClass}`}>
      {/* 1. Header: Checkbox and Title & Delete Button */}
      <div className="task-header">
        <div className="task-status">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleTaskCompletion(task.id)} // Use React's onChange handler
            id={`task-${task.id}`}
            aria-label={`Mark task ${task.title} as complete`}
          />
          <label htmlFor={`task-${task.id}`} className="task-title">
            {task.title}
          </label>
        </div>

        <button
          className="action-button"
          onClick={() => removeTask(task.id)} // Use React's onClick handler
          aria-label={`Delete task ${task.title}`}
        >
          {icons.trash} {/* Render the icon component */}
        </button>
      </div>

      {/* 2. Metadata: Priority and Due Date */}
      <div className="task-metadata">
        <span className={`priority ${priorityClass}`}>
          {icons.zap}
          {task.priority} Priority
        </span>

        {task.dueDate && (
          <span className={`due-date ${overdueClass}`}>
            {icons.clock}
            Due: {dueDateText}
          </span>
        )}
      </div>

      {/* 3. Description (Conditional Rendering) */}
      {task.description && <p className="task-desc">{task.description}</p>}

      {/* 4. Completion Status Badge (Conditional Rendering for completed items) */}
      {task.completed && (
        <div className="completion-badge">
          <span>
            {icons.checkCircle}
            Completed
          </span>
        </div>
      )}
    </div>
  );
};

export default TaskItem;
