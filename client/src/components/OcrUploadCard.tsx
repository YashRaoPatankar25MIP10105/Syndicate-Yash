import { useRef, useState } from "react";
// @ts-expect-error -- plain JS service module
import { uploadTimetable } from "../services/api";

export function OcrUploadCard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setState("loading");
    setMessage("");
    try {
      await uploadTimetable(file);
      setState("done");
      setMessage(`Imported schedule from ${file.name}.`);
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <section className="fmp-card fmp-ocr">
      <span className="fmp-tag">Optional</span>
      <h3 className="fmp-card-title">Import Faculty Timetable</h3>
      <p className="fmp-muted">
        Upload a timetable image to automatically import professor schedules.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="fmp-file-input"
        onChange={handleChange}
        aria-label="Upload timetable image"
      />
      <button
        type="button"
        className="fmp-btn fmp-btn-outline"
        onClick={() => inputRef.current?.click()}
        disabled={state === "loading"}
      >
        {state === "loading" ? "Uploading..." : "Upload Image"}
      </button>
      {message ? (
        <p className={state === "error" ? "fmp-error-text" : "fmp-success-text"}>{message}</p>
      ) : null}
    </section>
  );
}

export default OcrUploadCard;
