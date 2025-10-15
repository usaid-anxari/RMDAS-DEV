import { useMemo, useState } from "react"
import { Card, Button, Form, Row, Col, Alert } from "react-bootstrap"
import SignaturePad from "./SignaturePad"

export default function PreviewPane({
  content,
  candidateName,
  onBack,
  onSubmit,
  consent,
  setConsent,
  submitted = false,
}) {
  const [signerName, setSignerName] = useState("Dr. M. Khan")
  const [signerTitle, setSignerTitle] = useState("Professor, Computer Science")
  const [signature, setSignature] = useState({ type: "none", data: null })

  const today = useMemo(
    () =>
      new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    [],
  )

  return (
    <div>
      {submitted && (
        <Alert variant="success" className="mb-3">
          Recommendation submitted. Your entry is locked.
        </Alert>
      )}

      <Card className="mb-3">
        <Card.Body>
          <div className="text-center fw-bold mb-1">RECOMMENDATION LETTER</div>
          <div className="text-center text-muted mb-3" style={{ letterSpacing: 1 }}>
            —————————————
          </div>

          <p>To Whom It May Concern,</p>
          <p style={{ whiteSpace: "pre-wrap" }}>{content}</p>

          <div className="mt-4">
            <div className="mb-2">Sincerely,</div>

            {/* Signature block */}
            <SignaturePad disabled={submitted} onChange={setSignature} />
            <div className="text-muted" style={{ borderTop: "1px solid #dee2e6", marginTop: 8 }} />

            <div className="mt-2">
              <Form.Group as={Row} className="align-items-center mb-2" controlId="signerName">
                <Form.Label column sm="2">
                  Name
                </Form.Label>
                <Col sm="10">
                  <Form.Control
                    value={signerName}
                    onChange={(e) => setSignerName(e.target.value)}
                    disabled={submitted}
                  />
                </Col>
              </Form.Group>

              <Form.Group as={Row} className="align-items-center mb-2" controlId="signerTitle">
                <Form.Label column sm="2">
                  Title
                </Form.Label>
                <Col sm="10">
                  <Form.Control
                    value={signerTitle}
                    onChange={(e) => setSignerTitle(e.target.value)}
                    disabled={submitted}
                  />
                </Col>
              </Form.Group>

              <div className="small text-muted">Date: {today}</div>

              {signature?.type !== "none" && signature?.data && (
                <div className="mt-2">
                  <div className="small text-muted">Signature preview:</div>
                  {signature.type === "drawn" ? (
                    <img
                      src={signature.data}
                      alt="Signature preview"
                      style={{ maxWidth: "200px", maxHeight: "100px", border: "1px solid #dee2e6", borderRadius: 6 }}
                    />
                  ) : (
                    <div className="p-2 bg-light border rounded" style={{ fontFamily: "cursive", fontSize: "18px" }}>
                      {signature.data}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </Card.Body>
      </Card>

      <Form.Check
        type="checkbox"
        id="consent"
        className="mb-3"
        label="I consent to submit this recommendation and understand it cannot be edited after submission"
        checked={consent}
        onChange={(e) => setConsent(e.target.checked)}
        disabled={submitted}
      />

      <div className="d-flex gap-2">
        <Button variant="outline-secondary" onClick={onBack}>
          ← Edit
        </Button>
        <Button 
          variant="success" 
          onClick={() => onSubmit({
            content,
            recommenderPosition: signerTitle,
            recommendationType: "job",
            signatureType: signature?.type || "none",
            signatureData: signature?.data || null,
            consent
          })} 
          disabled={!consent || submitted}
        >
          Submit Recommendation
        </Button>
      </div>
    </div>
  )
}
