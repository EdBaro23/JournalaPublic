import React from "react";
import styles from "@/styles/Calendar.module.css"; // Import CSS module

interface CalendarWeekProps {
  currentDate: Date;
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

const CalendarWeek: React.FC<CalendarWeekProps> = ({
  currentDate,
  selectedDate,
  onSelectDate,
}) => {
  const daysInMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    1
  ).getDay();

  const days: (Date | null)[] = Array(firstDayOfMonth).fill(null);

  for (let i = 1; i <= daysInMonth; i++) {
    days.push(new Date(currentDate.getFullYear(), currentDate.getMonth(), i));
  }

  return (
    <div className={styles.calendarGrid}>
      {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map((day) => (
        <div key={day} className={styles.dayLabel}>
          {day}
        </div>
      ))}
      {days.map((day, index) => (
        <div
          key={index}
          className={`${styles.calendarDay} ${
            day && day.toDateString() === selectedDate.toDateString()
              ? styles.selected
              : ""
          }`}
          onClick={() => day && onSelectDate(day)}
        >
          {day ? day.getDate() : ""}
        </div>
      ))}
    </div>
  );
};

export default CalendarWeek;
