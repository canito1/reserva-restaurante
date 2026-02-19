import { memo } from "react";
import { Form } from "react-bootstrap";
import { format, parseISO } from "date-fns";
import { es } from "date-fns/locale";

const StepDate = memo(({ date, setDate, minDate }) => (
  <div className="animate-fade-in">
    <h2 className="display-6 fw-bold text-white text-center mb-4">
      Seleccione una fecha
    </h2>
    <div className="d-flex justify-content-center">
      <Form.Control
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        min={minDate}
        className="bg-secondary bg-opacity-25 border-secondary text-white"
        style={{ maxWidth: "300px" }}
      />
    </div>
    {date && (
      <p className="text-center text-muted mt-3">
        Fecha seleccionada:{" "}
        <span className="text-warning fw-semibold">
          {format(parseISO(date), "PPP", { locale: es })}
        </span>
      </p>
    )}
  </div>
));

StepDate.displayName = "StepDate";
export default StepDate;
