import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button, Row, Col, Container } from "react-bootstrap";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import dish3 from "@/assets/dish-3.jpg";

const dishes = [
  {
    id: 1,
    name: "Salmón a la plancha",
    description: "con salsa de eneldo",
    image: dish1,
  },
  {
    id: 2,
    name: "Pasta Carbonara",
    description: "con panceta curada",
    image: dish2,
  },
  {
    id: 3,
    name: "Entrecot Premium",
    description: "con vegetales asados",
    image: dish3,
  },
];

const MenuCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % dishes.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
  };

  return (
    <section className="py-5 bg-secondary bg-opacity-25">
      <Container>
        <div className="d-flex align-items-center justify-content-between mb-5">
          <div>
            <span className="text-warning text-uppercase small" style={{ letterSpacing: "2px" }}>
              Nuestros Platos
            </span>
            <h2 className="display-5 fw-bold text-white mt-2">
              Menú Destacado
            </h2>
          </div>
          <div className="d-flex gap-2">
            <Button
              variant="outline-warning"
              onClick={prevSlide}
              aria-label="Anterior"
            >
              <ChevronLeft size={20} />
            </Button>
            <Button
              variant="outline-warning"
              onClick={nextSlide}
              aria-label="Siguiente"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="position-relative overflow-hidden">
          <div
            className="d-flex transition-transform"
            style={{ 
              transform: `translateX(-${currentIndex * 100}%)`,
              transitionDuration: "500ms",
              transitionTimingFunction: "ease-out"
            }}
          >
            {dishes.map((dish) => (
              <div key={dish.id} className="w-100 flex-shrink-0 px-2">
                <Row className="g-4 align-items-center">
                  <Col md={6}>
                    <div className="position-relative overflow-hidden rounded" style={{ aspectRatio: "4/3" }}>
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-100 h-100 object-fit-cover"
                        style={{ transition: "transform 500ms", transform: "scale(1)" }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                      />
                    </div>
                  </Col>
                  <Col md={6}>
                    <div className="d-flex flex-column gap-3">
                      <h3 className="display-6 fw-bold text-white">
                        {dish.name}
                      </h3>
                      <p className="text-warning fs-5">{dish.description}</p>
                    </div>
                  </Col>
                </Row>
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="d-flex justify-content-center gap-2 mt-4">
          {dishes.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`rounded-pill border-0 transition-colors ${
                index === currentIndex ? "bg-warning" : "bg-secondary"
              }`}
              style={{ width: "8px", height: "8px" }}
              aria-label={`Ir al plato ${index + 1}`}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default MenuCarousel;

