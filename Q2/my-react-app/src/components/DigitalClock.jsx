import { useEffect, useState } from "react";

export default function DigitalClock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3>Digital Clock</h3>
      <h4>{time}</h4>
    </div>
  );
}
