import { useState } from "react";
import timeBg from "../assets/time-bg.png";

function Time() {
  const [times, setTimes] = useState(["", "", "", ""]);
  const [activities, setActivities] = useState(["", "", "", ""]);
  const [status, setStatus] = useState(["", "", "", ""]);

  function updateList(list, setList, index, value) {
    const newList = [...list];
    newList[index] = value;
    setList(newList);
  }

  return (
    <section className="time-page">
      <div className="time-canvas">
        <img className="time-bg-img" src={timeBg} alt="Today's Schedule" />

        <div className="schedule-column time-column">
          {times.map((item, index) => (
            <div className="schedule-row" key={index}>
              <span className="dot"></span>
              <input
                type="text"
                value={item}
                placeholder="08:00 AM"
                onChange={(e) =>
                  updateList(times, setTimes, index, e.target.value)
                }
              />
            </div>
          ))}
        </div>

        <div className="schedule-column activity-column">
          {activities.map((item, index) => (
            <div className="schedule-row" key={index}>
              <span className="dot"></span>
              <input
                type="text"
                value={item}
                placeholder="Study"
                onChange={(e) =>
                  updateList(activities, setActivities, index, e.target.value)
                }
              />
            </div>
          ))}
        </div>

        <div className="schedule-column status-column">
          {status.map((item, index) => (
            <div className="schedule-row" key={index}>
              <span className="dot"></span>
              <input
                type="text"
                value={item}
                placeholder="Done"
                onChange={(e) =>
                  updateList(status, setStatus, index, e.target.value)
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Time;