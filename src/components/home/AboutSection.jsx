import { Row, Col } from "react-bootstrap";
import dish1 from "@/assets/dish-1.jpg";

const AboutSection = () => {
  return (
    <section className="py-5 bg-dark">
      <div className="container">
        <Row className="g-4 align-items-center">
          {/* Image */}
          <Col md={6}>
            <div className="position-relative">
              <img
                src={dish1}
                alt="Plato gourmet"
                className="rounded shadow-lg w-100"
                style={{ aspectRatio: "4/3", objectFit: "cover" }}
              />
              <div className="position-absolute bottom-0 end-0 border border-warning rounded" style={{ width: "128px", height: "128px", transform: "translate(16px, 16px)", zIndex: -1 }} />
            </div>
          </Col>

          {/* Content */}
          <Col md={6}>
            <div className="d-flex flex-column gap-4">
              <span className="text-warning text-uppercase small" style={{ letterSpacing: "2px" }}>
                Sobre Nosotros
              </span>
              <h2 className="display-4 fw-bold text-white">
                Fauget Catering
                <br />
                Restaurante
              </h2>
              <p className="text-white text-opacity-75 lh-lg">
                Nos especializamos en crear experiencias culinarias excepcionales para eventos de todo tipo. 
                Nuestro equipo de chefs expertos combina técnicas tradicionales con innovación gastronómica 
                para ofrecer menús personalizados que deleitan a todos los paladares.
              </p>
              <p className="text-white text-opacity-75 lh-lg">
                Cada plato es una obra de arte, preparado con los ingredientes más frescos y de la más alta calidad. 
                Desde bodas elegantes hasta eventos corporativos, nos encargamos de cada detalle para que 
                tu evento sea inolvidable.
              </p>
            </div>
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default AboutSection;

