"use client";

"use client";
import { ClipboardList } from "lucide-react";
import { useRef } from "react";

function Header({ dispatch }) {
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e.preventDefault();
    dispatch({ type: "addNewTask", payload: inputRef.current.value });
    inputRef.current.value = "";
  }

  return (
    <header className="bg-white p-6 rounded-t-lg border-b-2 border-gray-300">
      <div className="flex gap-3 items-center text-3xl text-[#111827] font-bold ">
        <ClipboardList className="text-[#665fe5]" />
        <h1>To Do List</h1>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex justify-between gap-7 items-center mt-4"
      >
        <input
          ref={inputRef}
          type="text"
          className="rounded-lg border border-gray-300 outline-none flex-3 py-2 px-3"
          placeholder="Add a new task...."
        />
        <button className="flex-1 text-white font-medium py-2 px-3 bg-[#453bdf] rounded-lg">
          Add Task
        </button>
      </form>
    </header>
  );
}

export default Header;
