import React, { useState } from "react";
import type { Task, Priority } from "../../models/task";
import { Button } from "../common/Button";
import { Input } from "../common/Input";
import { Select } from "../common/Select";
import { useTasks } from "../../hooks/useTasks";
import "./addTaskForm.css";

interface AddTaskModalProps {
  isModalOpen: boolean;
  onClose: () => void;
}

// we should name this component as AddTaskModal instead of AddTaskForm
const AddTaskModal: React.FC<AddTaskModalProps> = ({
  isModalOpen,
  onClose,
}) => {
  const { addTask } = useTasks();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [dueDate, setDueDate] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    /* TODO: generate the task id in useState. in this component only accept user input data (do it later)
     */
    const newTask: Task = {
      id: Date.now().toString(),
      title,
      description,
      priority,
      completed: false,
      dueDate: dueDate ? new Date(dueDate) : undefined,
    };
    // Add your logic to save the new task here
    addTask(newTask);

    console.log("New Task:", newTask); // why not displaying the new task in the console?

    // Reset form fields after submission
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
  };

  // Assume this modal is only rendered when a state like `isModalOpen` is true
  return (
    <div
      className={`modal-overlay ${isModalOpen ? "modal-opened" : ""}`}
      onClick={onClose}
    >
      <form
        className="modal-content"
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
      >
        <h2>Add New Task</h2>
        <Input
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Input
          placeholder="Task Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Select
          options={["low", "medium", "high"]}
          value={priority}
          onChange={(value) => setPriority(value as Priority)}
        />
        <Input
          type="date"
          value={dueDate}
          placeholder="Due Date"
          onChange={(e) => setDueDate(e.target.value)}
        />
        <Button type="button" label="Close" onClick={onClose} />
        <Button type="submit" label="Add Task" />
      </form>
    </div>
  );
};

export default AddTaskModal;
