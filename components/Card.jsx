"use client";

import Header from "./Header";
import DoList from "./DoList";

import { useReducer } from "react";

const initialState = {
  status: "all",
  tasks: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "addNewTask":
      return {
        ...state,

        tasks: [
          ...state.tasks,
          {
            id: Date.now(),
            title: action.payload,
            complete: false,
          },
        ],
      };
    case "removeTask":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    case "completeTask":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload
            ? { ...task, complete: !task.complete }
            : task,
        ),
      };

    case "completeStatus":
      return {
        ...state,
        status: "complete",
      };

    case "unCompleteStatus":
      return {
        ...state,
        status: "uncomplete",
      };

    case "allStatus":
      return {
        ...state,
        status: "all",
      };
    default:
      return state;
  }
}

function Card() {
  const [{ status, tasks }, dispatch] = useReducer(reducer, initialState);

  console.log(status, tasks);
  return (
    <section className="mx-auto mt-28 bg-[#f9f9fa] w-1/2   rounded-lg shadow-[0_0_20px_rgba(59,130,246,0.6)]">
      <Header dispatch={dispatch} />
      <div className="Container  p-6">
        <DoList status={status} tasks={tasks} dispatch={dispatch} />
      </div>
    </section>
  );
}

export default Card;
