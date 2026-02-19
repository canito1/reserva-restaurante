import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button, Card, Col, Container, Row, ListGroup, Modal, OverlayTrigger, Tooltip } from "react-bootstrap";
import { getReservations, reserveTable, clearTable } from "@/lib/reservations";
import { format } from "date-fns";
import { toast } from "sonner";

const TOTAL_TABLES = 12;

const tableZone = (i) => (i <= 8 ? "principal" : "terraza");

const Mesas = () => {
  const [reservations, setReservations] = useState([]);
  const [selectedResId, setSelectedResId] = useState(null);
  const [draggedResId, setDraggedResId] = useState(null);
  const [zoneFilter, setZoneFilter] = useState("all");
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    setReservations(getReservations());
  }, []);

  const filtered = useMemo(
    () => reservations.filter((r) => r.date === selectedDate),
    [reservations, selectedDate]
  );

  const displayReservations = useMemo(
    () => filtered.filter((r) => zoneFilter === "all" || (r.zone || "").toLowerCase() === zoneFilter.toLowerCase()),
    [filtered, zoneFilter]
  );

  const unassigned = useMemo(() => displayReservations.filter((r) => !r.tableId), [displayReservations]);

  const tableMap = useMemo(() => {
    const map = {};
    filtered.forEach((r) => {
      if (r.tableId) map[r.tableId] = r;
    });
    return map;
  }, [filtered]);

  const handleAssign = (tableId) => {
    const resId = draggedResId || selectedResId;
    if (!resId) return;
    const reservation = reservations.find((r) => r.id === resId);
    if (!reservation) return;
    // enforce zone compatibility
    const tz = tableZone(tableId);
    if (reservation.zone && reservation.zone !== tz) {
      toast.error("La reserva no coincide con la zona de la mesa");
      setDraggedResId(null);
      return;
    }
    reserveTable(resId, tableId);
    setReservations(getReservations());
    setDraggedResId(null);
  };

  const [confirmClear, setConfirmClear] = useState(false);
  const [tableToClear, setTableToClear] = useState(null);

  const handleClear = (tableId) => {
    setTableToClear(tableId);
    setConfirmClear(true);
  };

  const confirmClearTable = () => {
    if (tableToClear != null) {
      clearTable(tableToClear);
      setReservations(getReservations());
      toast.success(`Mesa ${tableToClear} liberada exitosamente`);
    }
    setConfirmClear(false);
    setTableToClear(null);
  };

  const cancelClear = () => {
    setConfirmClear(false);
    setTableToClear(null);
  };

  const handleDragStart = (resId, e) => {
    setDraggedResId(resId);
    e.dataTransfer.setData("text/plain", resId);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedResId(null);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDropOnTable = (tableId, e) => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    const id = data || draggedResId;
    if (!id) return;
    reserveTable(id, tableId);
    setReservations(getReservations());
    setDraggedResId(null);
  };

  return (
    <main className="min-vh-100 position-relative">
      <Navbar />
      <section className="py-5">
        <Container>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="p-3">
                <h5>Reservas ({filtered.length})</h5>
                <div className="mb-2">
                  <select className="form-select mb-2" value={zoneFilter} onChange={(e) => setZoneFilter(e.target.value)}>
                    <option value="all">Todas las zonas</option>
                    <option value="principal">Principal</option>
                    <option value="terraza">Terraza</option>
                  </select>
                  <input
                    className="form-control"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <ListGroup>
                  {displayReservations.map((r) => (
                    <OverlayTrigger
                      key={r.id}
                      placement="right"
                      overlay={
                        <Tooltip id={`tooltip-res-${r.id}`}>
                          <div>{r.fullName || r.documentID}</div>
                          <div className="small">{r.time} • {r.guests || '—'} pax</div>
                          <div className="small">Zona: {r.zone || '—'}</div>
                        </Tooltip>
                      }
                    >
                      <ListGroup.Item
                        active={r.id === selectedResId}
                        onClick={() => setSelectedResId(r.id)}
                        draggable={!r.tableId}
                        onDragStart={(e) => !r.tableId && handleDragStart(r.id, e)}
                        onDragEnd={handleDragEnd}
                        style={{ cursor: r.tableId ? "default" : "grab" }}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <div className="fw-semibold">{r.fullName || r.documentID}</div>
                            <div className="small text-muted">{r.time} • {r.zone}</div>
                          </div>
                          <div className="text-end small">
                            {r.tableId ? (
                              <div>
                                <span className="text-warning">Mesa {r.tableId}</span>
                                <div>
                                  <Button size="sm" variant="outline-light" className="mt-2" onClick={() => { clearTable(r.tableId); setReservations(getReservations()); }}>Desasignar</Button>
                                </div>
                              </div>
                            ) : (
                              <span>—</span>
                            )}
                          </div>
                        </div>
                      </ListGroup.Item>
                    </OverlayTrigger>
                  ))}
                </ListGroup>
              </Card>
            </Col>

            <Col md={8}>
              <Card className="p-3">
                <h5>Panel de Mesas</h5>
                <div className="mt-3">
                  <Row xs={3} md={4} className="g-3">
                    {Array.from({ length: TOTAL_TABLES }).map((_, idx) => {
                      const id = idx + 1;
                      const owner = tableMap[id];
                      return (
                        <Col key={id} className="d-flex">
                          <OverlayTrigger
                            key={`table-tooltip-${id}`}
                            placement="top"
                            overlay={
                              <Tooltip id={`tooltip-table-${id}`}>
                                {owner ? (
                                  <div>
                                    <div className="fw-semibold">{owner.fullName || owner.documentID}</div>
                                    <div className="small">{owner.time} • Zona: {owner.zone}</div>
                                  </div>
                                ) : (
                                  <div className="small">Sin reserva</div>
                                )}
                              </Tooltip>
                            }
                          >
                            <div
                              className={`w-100 p-3 rounded text-center border ${owner ? 'bg-warning text-dark' : 'bg-secondary bg-opacity-10 text-white'}`}
                              onDragOver={handleDragOver}
                              onDrop={(e) => handleDropOnTable(id, e)}
                            >
                              <div className="fw-bold">Mesa {id}</div>
                              <div className="small">{tableZone(id)}</div>
                              <div className="mt-2 small">
                                {owner ? (
                                  <>
                                    <div>{owner.fullName || owner.documentID}</div>
                                    <div className="text-muted">{owner.time}</div>
                                    <Button size="sm" variant="outline-light" className="mt-2" onClick={() => handleClear(id)}>Liberar</Button>
                                  </>
                                ) : (
                                  <>
                                    <Button size="sm" variant="warning" onClick={() => handleAssign(id)} disabled={!selectedResId}>Asignar</Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </OverlayTrigger>
                        </Col>
                      );
                    })}
                  </Row>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
      <Footer />

      {/* Modal de confirmación para liberar mesa */}
      <Modal show={confirmClear} onHide={cancelClear} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirmar liberación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estás seguro de que deseas liberar la Mesa {tableToClear}? Esta acción eliminará la asignación actual.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={cancelClear}>
            Cancelar
          </Button>
          <Button variant="warning" onClick={confirmClearTable}>
            Liberar Mesa
          </Button>
        </Modal.Footer>
      </Modal>
    </main>
  );
};

export default Mesas;
