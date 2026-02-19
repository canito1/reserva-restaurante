import { memo } from "react";

const StepGuests = memo(({ guests, setGuests }) => (
  <div className="animate-fade-in">
    <h2 className="display-6 fw-bold text-white text-center mb-4">
      Elija la cantidad de personas
    </h2>
    <div className="d-flex flex-wrap justify-content-center gap-3">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
        <button
          key={n}
          onClick={() => setGuests(n)}
          className={`rounded-circle d-flex align-items-center justify-content-center fw-semibold transition-all ${
            guests === n
              ? "bg-warning text-dark"
              : "bg-secondary border border-secondary text-white border-warning"
          }`}
          style={{ width: "48px", height: "48px" }}
        >
          {n}
        </button>
      ))}
    </div>
  </div>
));

StepGuests.displayName = "StepGuests";
export default StepGuests;
