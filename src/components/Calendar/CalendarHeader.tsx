import React from "react";
import styles from "@/styles/Calendar.module.css"; // Import CSS module

interface CalendarHeaderProps {
  currentDate: Date;
  onNextMonth: () => void;
  onPreviousMonth: () => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({
  currentDate,
  onNextMonth,
  onPreviousMonth,
}) => {
  const month = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  return (
    <div className={styles.calendarHeader}>
      <button onClick={onPreviousMonth} className="arrow-button">◀</button>
      <span className="month-year">
        {month} {year}
      </span>
      <button onClick={onNextMonth} className="arrow-button">▶</button>
    </div>
  );
};

export default CalendarHeader;
