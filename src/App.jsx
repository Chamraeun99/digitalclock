import React, { useState, useEffect } from "react";

export default function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
  }, [formatTime]);

  function formatTime() {
    const hours24 = time.getHours();
    const hours = (hours24 % 12 || 12).toString().padStart(2, "0");
    const minutes = time.getMinutes().toString().padStart(2, "0");
    const seconds = time.getSeconds().toString().padStart(2, "0");
    const meridiem = hours24 >= 12 ? "PM" : "AM";

    return `${hours}:${minutes}:${seconds} ${meridiem}`;
  }

  return (
    <div className="clock-container">
      <div className="clock">
        <span>{formatTime()}</span>
      </div>
    </div>
  );
}
