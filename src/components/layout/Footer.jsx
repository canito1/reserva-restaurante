import { memo } from "react";
import { Link } from "react-router-dom";
import { Instagram, Facebook, Twitter } from "lucide-react";
import { Container, Row, Col } from "react-bootstrap";
import logo from "@/assets/logo.png";

const Footer = memo(() => {
  return (
    <footer className="bg-secondary bg-opacity-25 border-top border-secondary py-5">
      <Container>
        <Row className="g-4">
          {/* Logo & Description */}
          <Col md={3}>
            <div className="mb-3">
              <img 
                src={logo} 
                alt="Fauger Catering" 
                className="mb-3"
                style={{ height: "80px", width: "auto" }}
              />
              <p className="text-muted small mb-0">
                Catering de alta cocina para eventos inolvidables.
              </p>
            </div>
          </Col>

          {/* Menu */}
          <Col md={3}>
            <h4 className="fw-semibold text-white mb-3">Menú</h4>
            <ul className="list-unstyled d-flex flex-column gap-2">
              <li>
                <Link to="/" className="text-muted text-decoration-none small hover-warning">
                  Inicio
                </Link>
              </li>
              <li>
                <Link to="/reservar" className="text-muted text-decoration-none small hover-warning">
                  Reservar
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="text-muted text-decoration-none small hover-warning">
                  Contacto
                </Link>
              </li>
            </ul>
          </Col>

          {/* Contact */}
          <Col md={3}>
            <h4 className="fw-semibold text-white mb-3">Contacto</h4>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li>+34 912 345 678</li>
              <li>info@faugercatering.com</li>
              <li>Calle Principal 123, Madrid</li>
            </ul>
          </Col>

          {/* Social */}
          <Col md={3}>
            <h4 className="fw-semibold text-white mb-3">Síguenos</h4>
            <div className="d-flex gap-3">
              <a
                href="#"
                className="text-muted text-decoration-none hover-warning"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="text-muted text-decoration-none hover-warning"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="text-muted text-decoration-none hover-warning"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
            </div>
          </Col>
        </Row>

        <div className="mt-5 pt-4 border-top border-secondary text-center small text-muted">
          <p className="mb-0">© 2024 Fauger Catering. Todos los derechos reservados.</p>
        </div>
      </Container>
    </footer>
  );
});

Footer.displayName = "Footer";
export default Footer;

