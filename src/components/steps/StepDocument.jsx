import { memo } from "react";
import { Form, Button, Spinner } from "react-bootstrap";

const StepDocument = memo(({ documentID, setDocumentID, fetchUser, loading, error, userData, onClear }) => {
  const handleDocumentChange = (e) => {
    const value = e.target.value;
    // Solo permitir números y máximo 8 dígitos
    if (value === "" || (/^\d+$/.test(value) && value.length <= 8)) {
      setDocumentID(value);
    }
  };

  const isValidDocument = documentID.length === 8;
  const showEmptyWarning = documentID.length === 0 && !userData;

  return (
    <div className="animate-fade-in">
      <h2 className="display-6 fw-bold text-white text-center mb-4">
        Ingresa tu número de documento
      </h2>
      <div className="d-flex gap-2 justify-content-center mb-3">
        <Form.Control
          type="text"
          placeholder="Ej: 04412417"
          value={documentID}
          onChange={handleDocumentChange}
          className="bg-secondary bg-opacity-25 border-secondary text-white"
          style={{ maxWidth: "300px" }}
          disabled={userData !== null}
          maxLength={8}
        />
        {!userData ? (
          <Button
            variant="warning"
            onClick={() => {
              if (!isValidDocument) return;
              fetchUser(documentID);
            }}
            disabled={loading || !isValidDocument}
          >
            {loading ? <Spinner animation="border" size="sm" /> : "Verificar"}
          </Button>
        ) : (
          <Button
            variant="outline-warning"
            onClick={onClear}
          >
            Borrar
          </Button>
        )}
      </div>
      {showEmptyWarning && (
        <p className="text-info text-center small">Por favor, ingresa tu número de DNI para continuar</p>
      )}
      {!isValidDocument && documentID.length > 0 && !userData && (
        <p className="text-warning text-center small">El DNI debe tener 8 dígitos</p>
      )}
      {error && <p className="text-danger text-center">{error}</p>}
      {userData && (
        <div className="bg-secondary bg-opacity-25 p-4 rounded text-center">
          <p className="text-muted mb-1">Datos verificados:</p>
          <h4 className="text-warning fw-bold">{userData.fullName}</h4>
          <p className="text-muted small">Doc: {userData.documentID}</p>
        </div>
      )}
    </div>
  );
});

StepDocument.displayName = "StepDocument";
export default StepDocument;
