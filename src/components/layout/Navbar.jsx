import { useState, memo } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button, Navbar as BootstrapNavbar, Nav, Container } from "react-bootstrap";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import logo from "@/assets/logo.png";

const Navbar = memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Reservar", path: "/reservar" },
    { name: "Mesas", path: "/mesas" },
    { name: "Contáctanos", path: "/contacto" },
  ];

  return (
    <BootstrapNavbar 
      fixed="top" 
      expand="md" 
      className="bg-dark bg-opacity-80 backdrop-blur"
      style={{ backdropFilter: "blur(10px)" }}
    >
      <Container>
        <BootstrapNavbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img 
            src={logo} 
            alt="Fauger Catering" 
            className="d-inline-block align-top"
            style={{ height: "70px", width: "auto" }}
          />
        </BootstrapNavbar.Brand>
        
        <BootstrapNavbar.Toggle 
          aria-controls="basic-navbar-nav"
          onClick={() => setIsOpen(!isOpen)}
          className="border-0"
        >
          {isOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
        </BootstrapNavbar.Toggle>
        
        <BootstrapNavbar.Collapse id="basic-navbar-nav" in={isOpen}>
          <Nav className="ms-auto align-items-center gap-3">
            {navLinks.map((link) => (
              <Nav.Link
                key={link.path}
                as={Link}
                to={link.path}
                className={`text-uppercase small ${
                  location.pathname === link.path
                    ? "text-warning"
                    : "text-white text-opacity-70"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Nav.Link>
            ))}
            <Button
              variant="outline-light"
              size="sm"
              onClick={toggleTheme}
              className="rounded-circle p-2 d-flex align-items-center justify-content-center"
              title={isDark ? "Modo claro" : "Modo oscuro"}
              style={{ width: "36px", height: "36px" }}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </Button>
            <Button 
              variant="warning" 
              size="sm" 
              as={Link} 
              to="/contacto"
              onClick={() => setIsOpen(false)}
              className="d-none d-md-block"
            >
              Contactar
            </Button>
          </Nav>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
});

Navbar.displayName = "Navbar";
export default Navbar;

