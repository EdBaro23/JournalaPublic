"use client"
import React, { useState } from "react";
import CalendarHeader from "./CalendarHeader";
import CalendarWeek from "./CalendarWeek";
import TaskList from "./TaskList";
import styles from "@/styles/Calendar.module.css"; // Import the CSS module

const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  };

  const handlePreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  };

  const tasks = [
    { id: 1, date: "2023-12-15", title: "Buy a new telescope", time: "17:00 - 17:30" },
    { id: 2, date: "2023-12-15", title: "Buy tickets for Star Wars movie", time: "18:00 - 18:30" },
    { id: 3, date: "2023-12-15", title: "Dinner with girlfriend", time: "22:00 - 23:30" },
  ];

  return (
    <div className={styles.calendarWrapper}>
      <div className={styles.calendarContainer}>
        <CalendarHeader
          currentDate={currentDate}
          onNextMonth={handleNextMonth}
          onPreviousMonth={handlePreviousMonth}
        />
        <CalendarWeek
          currentDate={currentDate}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </div>
      <TaskList tasks={tasks} selectedDate={selectedDate} />
    </div>
  );
};

export default Calendar;
