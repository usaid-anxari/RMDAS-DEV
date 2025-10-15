import { useRef, useState } from "react";
import SignaturePad from "react-signature-pad-wrapper";
import { Button, Form, Row, Col } from "react-bootstrap";

export default function SignaturePadComponent({ disabled = false, onChange }) {
  const padRef = useRef(null);
  const [signatureType, setSignatureType] = useState("drawn");
  const [typedSignature, setTypedSignature] = useState("");

  const clear = () => {
    padRef.current?.clear();
    setTypedSignature("");
    if (onChange) onChange({ type: "none", data: null });
  };

  const handleDrawnEnd = () => {
    if (!padRef.current?.isEmpty()) {
      const data = padRef.current.toDataURL("image/png");
      if (onChange) onChange({ type: "drawn", data });
    }
  };

  const handleTypedChange = (e) => {
    const value = e.target.value;
    setTypedSignature(value);
    if (onChange) onChange({ type: "typed", data: value });
  };

  const handleTypeChange = (type) => {
    setSignatureType(type);
    if (type === "none") {
      if (onChange) onChange({ type: "none", data: null });
    }
  };

  return (
    <div>
      <Row className="mb-3">
        <Col>
          <Form.Label>Signature Type</Form.Label>
          <div className="d-flex gap-3">
            <Form.Check
              type="radio"
              name="signatureType"
              label="Draw Signature"
              checked={signatureType === "drawn"}
              onChange={() => handleTypeChange("drawn")}
              disabled={disabled}
            />
            <Form.Check
              type="radio"
              name="signatureType"
              label="Type Signature"
              checked={signatureType === "typed"}
              onChange={() => handleTypeChange("typed")}
              disabled={disabled}
            />
            <Form.Check
              type="radio"
              name="signatureType"
              label="No Signature"
              checked={signatureType === "none"}
              onChange={() => handleTypeChange("none")}
              disabled={disabled}
            />
          </div>
        </Col>
      </Row>

      {signatureType === "drawn" && (
        <div>
          <div
            style={{
              border: "1px solid #dee2e6",
              borderRadius: 8,
              overflow: "hidden",
              background: "#fff",
              height: "200px",
            }}>
            <SignaturePad
              ref={padRef}
              options={{
                penColor: "#0d6efd",
                backgroundColor: "#ffffff",
                onEnd: handleDrawnEnd,
              }}
            />
          </div>
          <div className="d-flex justify-content-end mt-2">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={clear}
              disabled={disabled}>
              Clear Signature
            </Button>
          </div>
        </div>
      )}

      {signatureType === "typed" && (
        <div>
          <Form.Control
            type="text"
            placeholder="Type your full name"
            value={typedSignature}
            onChange={handleTypedChange}
            disabled={disabled}
            style={{ fontFamily: "cursive", fontSize: "18px" }}
          />
          <Form.Text className="text-muted">
            This will be used as your digital signature
          </Form.Text>
        </div>
      )}

      {signatureType === "none" && (
        <div className="text-center p-4 bg-light rounded">
          <p className="text-muted mb-0">No signature will be added to this recommendation.</p>
        </div>
      )}
    </div>
  );
}
