import { List, Circle, CircleCheck } from "lucide-react";

import styles from "./Status.module.css";

function Status({ dispatch, status, tasks }) {
  const completedLen = tasks.filter((task) => task.complete).length || null;
  const unCompletedLen = tasks.filter((task) => !task.complete).length || null;
  const allLen = tasks.length || null;
  return (
    <ul className={styles.status}>
      <li
        className={status === "all" ? "active" : ""}
        onClick={() => dispatch({ type: "allStatus" })}
      >
        <List size={18} />
        <span>All</span>
        <span>{allLen || ""}</span>
      </li>
      <li
        className={status === "uncomplete" ? "active" : ""}
        onClick={() => dispatch({ type: "unCompleteStatus" })}
      >
        <Circle size={18} />
        <span>UnCompleted</span>
        <span className={styles.length}>{unCompletedLen || ""}</span>
      </li>
      <li
        className={status === "complete" ? "active" : ""}
        onClick={() => dispatch({ type: "completeStatus" })}
      >
        <CircleCheck size={18} />
        <span>Completed</span>
        <span>{completedLen || ""}</span>
      </li>
    </ul>
  );
}

export default Status;
