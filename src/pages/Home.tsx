import React, { useState } from "react";
import { Button } from "../components/common/Button";
import { Select } from "../components/common/Select";
import { Input } from "../components/common/Input";
import { Checkbox } from "../components/common/Checkbox";
import AddTaskModal from "../components/tasks/AddTaskModal";
import TaskList from "../components/tasks/TaskList";

function Home() {
  const [fruit, setFruit] = useState("apple");
  const [value, setValue] = useState("");
  const [isChecked, setIsChecked] = useState(true);
  // add state to control the modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);
  // add onClose handler to close the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <AddTaskModal isModalOpen={isModalOpen} onClose={handleCloseModal} />
      <TaskList />
      <Button label="Add Task" onClick={() => setIsModalOpen(true)} />

      <Button label="Click me" onClick={() => alert(value)} />
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something"
      />
      <Select
        options={["apple", "banana", "cherry"]}
        value={fruit}
        onChange={setFruit}
      />

      <div>
        <Checkbox
          checked={isChecked}
          label="React checkbox"
          onChange={setIsChecked}
        />
        <p>{isChecked ? "checked" : "Not checked"}</p>
      </div>
    </>
  );
}

export default Home;
