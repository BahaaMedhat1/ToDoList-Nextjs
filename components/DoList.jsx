import Status from "./Status";
import Tasks from "./Tasks";

function DoList({ tasks, dispatch, status }) {
  return (
    <div className=" bg-[#f9f9fa] border border-gray-200  rounded-md">
      <Status dispatch={dispatch} status={status} tasks={tasks} />
      <Tasks tasks={tasks} dispatch={dispatch} status={status} />
    </div>
  );
}

export default DoList;
