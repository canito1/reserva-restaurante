import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button, Form } from "react-bootstrap";
import { Phone, Mail, MapPin, Instagram, Facebook, Twitter } from "lucide-react";
import { toast } from "sonner";
import heroBg from "@/assets/hero-pasta.jpg";

const Contacto = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success("¡Mensaje enviado! Nos pondremos en contacto contigo pronto.");
    setFormData({ nombre: "", apellido: "", email: "", telefono: "", mensaje: "" });
  };

  return (
    <main className="min-vh-100 bg-dark">
      <Navbar />
      
      {/* Hero */}
      <section
        className="position-relative d-flex align-items-center justify-content-center"
        style={{
          height: "40vh",
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark bg-opacity-70" />
        <div className="position-relative z-1 text-center">
          <h1 className="display-3 fw-bold text-white mb-3">
            CONTÁCTANOS
          </h1>
          <div className="w-25 h-1 bg-warning mx-auto" />
        </div>
      </section>

      {/* Content */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Contact Info */}
            <div className="col-lg-6">
              <div className="mb-5">
                <h2 className="display-5 fw-bold text-white mb-3">
                  Ponte en contacto
                </h2>
                <p className="text-muted">
                  Estamos aquí para ayudarte con cualquier consulta sobre nuestros servicios de catering.
                </p>
              </div>

              <div className="d-flex flex-column gap-4">
                <div className="d-flex align-items-start gap-3">
                  <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center flex-shrink-0">
                    <Phone className="text-warning" size={20} />
                  </div>
                  <div>
                    <h3 className="fw-semibold text-white mb-1">Teléfono</h3>
                    <p className="text-muted mb-0">+34 912 345 678</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center flex-shrink-0">
                    <Mail className="text-warning" size={20} />
                  </div>
                  <div>
                    <h3 className="fw-semibold text-white mb-1">Email</h3>
                    <p className="text-muted mb-0">info@faugercatering.com</p>
                  </div>
                </div>

                <div className="d-flex align-items-start gap-3">
                  <div className="bg-warning bg-opacity-10 rounded p-3 d-flex align-items-center justify-content-center flex-shrink-0">
                    <MapPin className="text-warning" size={20} />
                  </div>
                  <div>
                    <h3 className="fw-semibold text-white mb-1">Dirección</h3>
                    <p className="text-muted mb-0">Calle Principal 123, Lima - Perú</p>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="mt-5">
                <h3 className="fw-semibold text-white mb-3">Síguenos</h3>
                <div className="d-flex gap-3">
                  <a
                    href="#"
                    className="bg-secondary bg-opacity-25 border border-secondary rounded p-2 d-flex align-items-center justify-content-center text-muted text-decoration-none hover-warning"
                    aria-label="Instagram"
                    style={{ width: "40px", height: "40px" }}
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="#"
                    className="bg-secondary bg-opacity-25 border border-secondary rounded p-2 d-flex align-items-center justify-content-center text-muted text-decoration-none hover-warning"
                    aria-label="Facebook"
                    style={{ width: "40px", height: "40px" }}
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="#"
                    className="bg-secondary bg-opacity-25 border border-secondary rounded p-2 d-flex align-items-center justify-content-center text-muted text-decoration-none hover-warning"
                    aria-label="Twitter"
                    style={{ width: "40px", height: "40px" }}
                  >
                    <Twitter size={18} />
                  </a>
                </div>
              </div>

              {/* Map placeholder */}
              <div className="mt-5 bg-secondary bg-opacity-25 rounded border border-secondary d-flex align-items-center justify-content-center" style={{ height: "256px" }}>
                <div className="text-center text-muted">
                  <MapPin className="mb-2 opacity-50" size={32} />
                  <p className="small mb-0">Mapa de ubicación</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="col-lg-6">
              <div className="bg-secondary bg-opacity-25 rounded border border-secondary p-4">
                <h2 className="display-6 fw-bold text-white mb-4">
                  Envíanos un mensaje
                </h2>
                <Form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-6">
                      <Form.Label className="text-muted small">Nombre*</Form.Label>
                      <Form.Control
                        required
                        type="text"
                        value={formData.nombre}
                        onChange={(e) =>
                          setFormData({ ...formData, nombre: e.target.value })
                        }
                        className="bg-dark border-secondary text-white"
                      />
                    </div>
                    <div className="col-6">
                      <Form.Label className="text-muted small">Apellido</Form.Label>
                      <Form.Control
                        type="text"
                        value={formData.apellido}
                        onChange={(e) =>
                          setFormData({ ...formData, apellido: e.target.value })
                        }
                        className="bg-dark border-secondary text-white"
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <Form.Label className="text-muted small">N° de Teléfono</Form.Label>
                    <Form.Control
                      type="tel"
                      value={formData.telefono}
                      onChange={(e) =>
                        setFormData({ ...formData, telefono: e.target.value })
                      }
                      className="bg-dark border-secondary text-white"
                    />
                  </div>

                  <div className="mb-3">
                    <Form.Label className="text-muted small">Email*</Form.Label>
                    <Form.Control
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="bg-dark border-secondary text-white"
                    />
                  </div>

                  <div className="mb-4">
                    <Form.Label className="text-muted small">Mensaje</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      value={formData.mensaje}
                      onChange={(e) =>
                        setFormData({ ...formData, mensaje: e.target.value })
                      }
                      className="bg-dark border-secondary text-white"
                      placeholder="¿Cómo podemos ayudarte?"
                    />
                  </div>

                  <Button type="submit" variant="warning" className="w-100" size="lg">
                    Enviar Mensaje
                  </Button>
                </Form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Contacto;

