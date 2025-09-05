import React, {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import ListTask from "./ListTask";
import AddTask from "./AddTask";

interface Task {
  nameTask: string;
  status: boolean;
}

export default function Index() {
  const [listTask, setListTask] = useState<Task[]>([]);

  const dataLocal = localStorage.getItem("listTask");

  useEffect(() => {
    if (dataLocal) {
      setListTask([...JSON.parse(dataLocal)]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("listTask", JSON.stringify(listTask));
  }, [listTask]);

  const [valueTask, setValueTask] = useState<Task | null>(null);

  const handleInputTask = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.value !== null) {
      setValueTask({ nameTask: e.target.value, status: false });
    }
  };

  const handleAddTask = (e: FormEvent) => {
    e.preventDefault();
    console.log(valueTask);
    if (valueTask === null || valueTask?.nameTask === "") {
      alert("Input không được để trống");
    } else if (valueTask !== null) {
      setListTask([...listTask, valueTask]);
      setValueTask({ nameTask: "", status: false });
    }
  };

  const handleDelete = (e: Task) => {
    if (e) {
      setListTask((prev) => prev.filter((t) => t !== e));
    }
  };

  const handleSubmitTask = (e: Task) => {
    console.log(e);

    if (e) {
      setListTask((prev) =>
        prev.map((t) =>
          t.nameTask !== e.nameTask
            ? t
            : { nameTask: e.nameTask, status: !t.status }
        )
      );
    }
  };

  return (
    <div className="flex mt-5 justify-center ">
      <div className="bg-red-400 text-white w-[500px] rounded-[10px]">
        <h1 className="text-start text-4xl px-[60px] pt-[40px]">Todo List</h1>
        <p className="pb-1.5 px-[60px] ">Get things done, one item at a time</p>
        <hr />
        <ListTask
          listTask={listTask}
          handleDelete={handleDelete}
          handleSubmitTask={handleSubmitTask}
        />
        <h4 className="text-start text-2xl px-[60px] pt-[20px]">
          Add to the todo list
        </h4>
        <AddTask
          handleInputTask={handleInputTask}
          handleAddTask={handleAddTask}
          valueTask={valueTask}
        />
      </div>
    </div>
  );
}
