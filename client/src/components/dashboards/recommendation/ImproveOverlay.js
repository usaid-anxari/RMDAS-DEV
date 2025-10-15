import { Modal, ProgressBar } from "react-bootstrap";

export default function AIImproverOverlay({ show }) {
  return (
    <Modal show={show} backdrop="static" centered>
      <Modal.Header>
        <Modal.Title>AI is improving your text...</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="mb-3">
          We’re applying grammar and clarity improvements.
        </div>
        <ProgressBar now={65} label="65%" animated striped className="mb-3" />
        <div className="small text-muted">Checking grammar...</div>
        <div className="small text-muted">Enhancing clarity...</div>
      </Modal.Body>
    </Modal>
  );
}
