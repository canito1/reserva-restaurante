import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import heroPasta from "@/assets/hero-pasta.jpg";

const HeroSection = () => {
  return (
    <section className="position-relative d-flex align-items-center justify-content-center overflow-hidden" style={{ height: "100vh", minHeight: "100vh" }}>
      {/* Background Image */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ 
          backgroundImage: `url(${heroPasta})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          zIndex: 0
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-50" style={{ zIndex: 1 }} />
      </div>

      {/* Content */}
      <div className="position-relative text-center px-3 animate-fade-in" style={{ zIndex: 2 }}>
        <h1 className="display-1 fw-bold text-white mb-4" style={{ letterSpacing: "2px" }}>
          FAUGET CATERING
        </h1>
        <div className="w-25 h-1 bg-warning mx-auto mb-4" />
        <p className="text-white text-opacity-75 fs-5 mx-auto mb-5" style={{ maxWidth: "600px" }}>
          Experiencias gastronómicas únicas para tus eventos más especiales
        </p>
        <Button variant="warning" size="lg" as={Link} to="/reservar">
          Hacer Reserva
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="position-absolute bottom-0 start-50 translate-middle-x mb-4 animate-bounce">
        <div className="border border-white border-opacity-30 rounded-pill d-flex justify-content-center" style={{ width: "24px", height: "40px" }}>
          <div className="bg-warning rounded-pill mt-2" style={{ width: "4px", height: "12px" }} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

