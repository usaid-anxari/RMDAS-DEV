import { Badge } from "react-bootstrap";

export default function WriteEditor({
  value,
  onChange,
  maxLength = 2000,
  disabled = false,
}) {
  const charCount = value?.length || 0;
  const overLimit = charCount > maxLength;

  return (
    <div>
      <label className="form-label fw-semibold">
        Write your recommendation
      </label>
      <textarea
        className="form-control"
        rows={12}
        placeholder="Write your recommendation..."
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      />
      <div className="d-flex justify-content-between align-items-center mt-2">
        <small className="text-muted">
          Please keep within 2000 characters.
        </small>
        <small className={overLimit ? "text-danger" : "text-muted"}>
          Character count:{" "}
          <Badge bg={overLimit ? "danger" : "secondary"}>
            {charCount} / {maxLength}
          </Badge>
        </small>
      </div>
    </div>
  );
}
