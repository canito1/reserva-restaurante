import { memo } from "react";

const zones = [
  { id: "principal", name: "Salón Principal" },
  { id: "terraza", name: "Terraza" },
];

const StepZone = memo(({ zone, setZone }) => (
  <div className="animate-fade-in">
    <h2 className="display-6 fw-bold text-white text-center mb-4">
      Selecciona tu zona preferida
    </h2>
    <div className="row g-3">
      {zones.map((z) => (
        <div key={z.id} className="col-6">
          <button
            onClick={() => setZone(z.id)}
            className={`w-100 p-4 rounded border-2 transition-all text-center ${
              zone === z.id
                ? "border-warning bg-warning bg-opacity-10 text-white"
                : "border-secondary bg-secondary bg-opacity-25 text-muted border-warning border-opacity-50"
            }`}
            style={{ borderStyle: "solid" }}
          >
            <span className="fs-5 fw-semibold">{z.name}</span>
          </button>
        </div>
      ))}
    </div>
  </div>
));

StepZone.displayName = "StepZone";
export default StepZone;
