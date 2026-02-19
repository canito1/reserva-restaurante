import { Utensils, Users, Clock, Award } from "lucide-react";
import { Container, Row, Col } from "react-bootstrap";
import { useTheme } from "@/hooks/useTheme";

const FeaturesSection = () => {
  const { isDark } = useTheme();
  
  return (
    <section className={`py-5 ${isDark ? 'bg-dark' : 'bg-light'}`}>
      <Container>
        <div className="text-center mb-5">
          <span className="text-warning text-uppercase small" style={{ letterSpacing: "2px" }}>
            ¿Por qué elegirnos?
          </span>
          <h2 className={`display-5 fw-bold mt-2 ${isDark ? 'text-white' : 'text-dark'}`}>
            Razones para Reservar con Nosotros
          </h2>
        </div>

        <Row className="g-4">
          <Col xs={12} sm={6} lg={3}>
            <div className={`p-4 rounded border h-100 ${
              isDark 
                ? 'bg-secondary bg-opacity-25 border-secondary hover-border-warning' 
                : 'bg-white border-light shadow-sm'
            } transition-all`}>
              <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center mb-3" style={{ width: "56px", height: "56px" }}>
                <Utensils className="text-warning" size={28} strokeWidth={2} />
              </div>
              <h3 className={`fs-4 fw-semibold mb-2 ${isDark ? 'text-white' : 'text-dark'}`}>
                Alta Gastronomía
              </h3>
              <p className={`small mb-0 ${isDark ? 'text-white text-opacity-75' : 'text-muted'}`}>
                Platos elaborados por chefs de renombre internacional.
              </p>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={`p-4 rounded border h-100 ${
              isDark 
                ? 'bg-secondary bg-opacity-25 border-secondary hover-border-warning' 
                : 'bg-white border-light shadow-sm'
            } transition-all`}>
              <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center mb-3" style={{ width: "56px", height: "56px" }}>
                <Users className="text-warning" size={28} strokeWidth={2} />
              </div>
              <h3 className={`fs-4 fw-semibold mb-2 ${isDark ? 'text-white' : 'text-dark'}`}>
                Servicio de Calidad
              </h3>
              <p className={`small mb-0 ${isDark ? 'text-white text-opacity-75' : 'text-muted'}`}>
                Personal altamente capacitado y profesional.
              </p>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={`p-4 rounded border h-100 ${
              isDark 
                ? 'bg-secondary bg-opacity-25 border-secondary hover-border-warning' 
                : 'bg-white border-light shadow-sm'
            } transition-all`}>
              <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center mb-3" style={{ width: "56px", height: "56px" }}>
                <Clock className="text-warning" size={28} strokeWidth={2} />
              </div>
              <h3 className={`fs-4 fw-semibold mb-2 ${isDark ? 'text-white' : 'text-dark'}`}>
                Puntualidad
              </h3>
              <p className={`small mb-0 ${isDark ? 'text-white text-opacity-75' : 'text-muted'}`}>
                Cumplimos con los tiempos acordados sin excepción.
              </p>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={`p-4 rounded border h-100 ${
              isDark 
                ? 'bg-secondary bg-opacity-25 border-secondary hover-border-warning' 
                : 'bg-white border-light shadow-sm'
            } transition-all`}>
              <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center mb-3" style={{ width: "56px", height: "56px" }}>
                <Award className="text-warning" size={28} strokeWidth={2} />
              </div>
              <h3 className={`fs-4 fw-semibold mb-2 ${isDark ? 'text-white' : 'text-dark'}`}>
                Mejor Atención
              </h3>
              <p className={`small mb-0 ${isDark ? 'text-white text-opacity-75' : 'text-muted'}`}>
                Tu satisfacción es nuestra máxima prioridad.
              </p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default FeaturesSection;

