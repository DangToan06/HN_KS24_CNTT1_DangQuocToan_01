import { Button, Input } from "antd";
import React, { type ChangeEvent, type FormEvent } from "react";

interface Task {
  nameTask: string;
  status: boolean;
}

type PropType = {
  handleInputTask: (e: ChangeEvent<HTMLInputElement>) => void;
  handleAddTask: (e: FormEvent) => void;
  valueTask: Task | null;
};

export default function AddTask({
  handleInputTask,
  handleAddTask,
  valueTask,
}: PropType) {
  return (
    <div className="flex mx-[60px] mb-[40px] mt-[10px]">
      <Input
        placeholder="Basic usage"
        onChange={(e) => handleInputTask(e)}
        value={valueTask?.nameTask}
      />
      <Button color="danger" variant="solid" onClick={handleAddTask}>
        Add Item
      </Button>
    </div>
  );
}
