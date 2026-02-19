import { memo } from "react";

const timeSlots = [
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

const StepTime = memo(({ time, setTime }) => (
  <div className="animate-fade-in">
    <h2 className="display-6 fw-bold text-white text-center mb-4">
      Elige una hora
    </h2>
    <div className="row g-2">
      {timeSlots.map((t) => (
        <div key={t} className="col-6 col-md-3">
          <button
            onClick={() => setTime(t)}
            className={`w-100 p-3 rounded border transition-all fw-medium ${
              time === t
                ? "border-warning bg-warning text-dark"
                : "border-secondary bg-secondary bg-opacity-25 text-white border-warning"
            }`}
          >
            {t}
          </button>
        </div>
      ))}
    </div>
  </div>
));

StepTime.displayName = "StepTime";
export default StepTime;
