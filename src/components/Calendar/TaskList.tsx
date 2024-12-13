import React from "react";

interface Task {
  id: number;
  date: string;
  title: string;
  time: string;
}

interface TaskListProps {
  tasks: Task[];
  selectedDate: Date;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, selectedDate }) => {
  const selectedDateString = selectedDate.toISOString().split("T")[0];

  const filteredTasks = tasks.filter((task) => task.date === selectedDateString);

  return (
    <div className="task-list">
      <h3>
        Tasks for{" "}
        {selectedDate.toLocaleDateString("default", {
          weekday: "long",
          month: "long",
          day: "numeric",
        })}
      </h3>
      {filteredTasks.length === 0 ? (
        <p>No tasks for this day.</p>
      ) : (
        filteredTasks.map((task) => (
          <div key={task.id} className="task-item">
            <span className="task-time">{task.time}</span>
            <span className="task-title">{task.title}</span>
          </div>
        ))
      )}
    </div>
  );
};

export default TaskList;
