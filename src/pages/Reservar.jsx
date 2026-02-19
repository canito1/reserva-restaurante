import { useState, useCallback, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "react-bootstrap";
import { toast } from "sonner";
import heroPasta from "@/assets/hero-pasta.jpg";
import { useUserData } from "@/hooks/useUserData";
import { saveReservation } from "@/lib/reservations";
import StepDocument from "@/components/steps/StepDocument";
import StepZone from "@/components/steps/StepZone";
import StepGuests from "@/components/steps/StepGuests";
import StepDate from "@/components/steps/StepDate";
import StepTime from "@/components/steps/StepTime";

const zones = [
  { id: "principal", name: "Salón Principal" },
  { id: "terraza", name: "Terraza" },
];

const timeSlots = [
  "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
  "3:00 PM", "7:00 PM", "7:30 PM", "8:00 PM",
  "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

const Reservar = () => {
  const [step, setStep] = useState(1);
  const [documentID, setDocumentID] = useState("");
  const [zone, setZone] = useState("");
  const [guests, setGuests] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const { userData, loading, error, fetchUser, clearUser } = useUserData();

  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  const handleNext = useCallback(() => {
    if (step === 1 && !documentID) {
      toast.error("Por favor ingresa tu número de documento");
      return;
    }
    if (step === 1 && !userData) {
      toast.error("Por favor verifica tu documento");
      return;
    }
    if (step === 2 && !zone) {
      toast.error("Por favor selecciona una zona");
      return;
    }
    if (step === 3 && !guests) {
      toast.error("Por favor selecciona el número de personas");
      return;
    }
    if (step === 4 && !date) {
      toast.error("Por favor selecciona una fecha");
      return;
    }
    if (step === 5 && !time) {
      toast.error("Por favor selecciona una hora");
      return;
    }
    if (step < 5) {
      setStep(step + 1);
    } else {
      // persist reservation
      try {
        const res = {
          documentID,
          fullName: userData?.fullName || "",
          zone,
          guests,
          date,
          time,
          tableId: null,
          createdAt: new Date().toISOString(),
        };
        saveReservation(res);
        toast.success("¡Reserva confirmada! Te enviaremos un email de confirmación.");
      } catch (e) {
        toast.error("Error al guardar la reserva");
      }
    }
  }, [step, documentID, userData, zone, guests, date, time]);

  const handleBack = useCallback(() => {
    if (step > 1) setStep(step - 1);
  }, [step]);

  const handleFetchUser = useCallback((doc) => {
    fetchUser(doc);
  }, [fetchUser]);

  const handleClearDocument = useCallback(() => {
    setDocumentID("");
    clearUser();
  }, [clearUser]);

  return (
    <main className="min-vh-100 position-relative">
      {/* Background Image */}
      <div 
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{ 
          backgroundImage: `url(${heroPasta})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          zIndex: 0
        }}
      />
      
      {/* Background Overlay */}
      <div className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-60" style={{ zIndex: 1 }} />
      
      <div style={{ position: "relative", zIndex: 2 }}>
        <Navbar />
        
        {/* Hero */}
        <section
          className="position-relative d-flex align-items-center justify-content-center"
          style={{
            height: "40vh",
          }}
        >
          <div className="position-relative z-1 text-center">
            <h1 className="display-3 fw-bold text-white mb-3">
              Reservar
            </h1>
            <div className="w-25 h-1 bg-warning mx-auto" />
          </div>
        </section>

        {/* Progress Steps */}
        <div className="container py-5">
        <div className="d-flex justify-content-center gap-3 mb-5">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`rounded-circle d-flex align-items-center justify-content-center fw-semibold transition-colors ${
                s === step
                  ? "bg-warning text-dark"
                  : s < step
                  ? "bg-warning bg-opacity-30 text-white"
                  : "bg-secondary text-muted"
              }`}
              style={{ width: "40px", height: "40px" }}
            >
              {s}
            </div>
          ))}
        </div>

        {/* Step Content */}
        <div className="mx-auto" style={{ maxWidth: "800px" }}>
          {step === 1 && (
              <StepDocument
                documentID={documentID}
                setDocumentID={setDocumentID}
                fetchUser={handleFetchUser}
                loading={loading}
                error={error}
                userData={userData}
                onClear={handleClearDocument}
              />
            )}

            {step === 2 && <StepZone zone={zone} setZone={setZone} />}

            {step === 3 && <StepGuests guests={guests} setGuests={setGuests} />}

            {step === 4 && (
              <StepDate date={date} setDate={setDate} minDate={minDate} />
            )}

            {step === 5 && <StepTime time={time} setTime={setTime} />}

            {/* Navigation */}
            <div className="d-flex justify-content-between mt-5">
              <Button
                variant="outline-warning"
                onClick={handleBack}
                disabled={step === 1}
              >
                Anterior
              </Button>
              <Button variant="warning" onClick={handleNext}>
                {step === 5 ? "Confirmar Reserva" : "Siguiente"}
              </Button>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  );
};

export default Reservar;

