import { DeleteFilled } from "@ant-design/icons";
import React from "react";

interface Task {
  nameTask: string;
  status: boolean;
}

type PropType = {
  listTask: Task[];
  handleDelete: (task: Task) => void;
  handleSubmitTask: (task: Task) => void;
};

export default function ListTask({
  listTask,
  handleDelete,
  handleSubmitTask,
}: PropType) {
  return (
    <div className="mt-12">
      {listTask.map((task, index) => {
        return (
          <div key={index}>
            <div className="flex justify-between px-[60px] py-3.5 mb-1 bg-red-300">
              <div>
                {task.status === true ? (
                  <s>{task.nameTask}</s>
                ) : (
                  <p>{task.nameTask}</p>
                )}
              </div>
              <div className="flex gap-2">
                {task.status === true ? (
                  <input
                    type="checkbox"
                    checked
                    style={{ color: "red" }}
                    onChange={() => handleSubmitTask(task)}
                  />
                ) : (
                  <input
                    type="checkbox"
                    style={{ color: "red" }}
                    onChange={() => handleSubmitTask(task)}
                  />
                )}

                <DeleteFilled
                  style={{ color: "red", cursor: "pointer" }}
                  onClick={() => handleDelete(task)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
