import { Circle, CircleCheck, Trash2 } from "lucide-react";

function Task({ task, dispatch }) {
  return (
    <li className="flex justify-between items-center bg-white my-3 rounded-md  p-3      border border-gray-200">
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={() => dispatch({ type: "completeTask", payload: task.id })}
      >
        {task.complete ? (
          <CircleCheck className="text-green-500 " size={18} />
        ) : (
          <Circle size={18} />
        )}
        <span className={task.complete ? "line-through text-gray-400" : ""}>
          {task.title}
        </span>
      </div>
      <Trash2
        className="text-red-400 hover:w-6 hover:h-6 transition-all duration-200 "
        size={18}
        onClick={() => dispatch({ type: "removeTask", payload: task.id })}
      />
    </li>
  );
}

export default Task;
