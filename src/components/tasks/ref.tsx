function name(params: type) {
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

        <span className={`due-date ${overdueClass}`}>
          {icons.clock}
          Due: {dueDateText}
        </span>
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
}
