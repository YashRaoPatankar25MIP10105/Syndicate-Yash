// Central API layer for FindMyProf.
// The backend already exists; we only consume it here.
// Configure the base URL with VITE_API_BASE_URL (defaults to same-origin).

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:3001";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  if (!response.ok) {
    throw new Error(`Request failed (${response.status})`);
  }
  return response.json();
}

/** GET /faculty */
export function getFaculty() {
  return request("/faculty");
}

/** GET /faculty/:id */
export function getProfessor(id) {
  return request(`/faculty/${encodeURIComponent(id)}`);
}

/** POST /ocr/upload — optional timetable import */
export function uploadTimetable(file) {
  const formData = new FormData();
  formData.append("file", file);
  return request("/ocr/upload", { method: "POST", body: formData });
}

/**
 * OPTIONAL ENDPOINT
 * GET /faculty/:id/common-slots
 * Returns the free slots shared between the student and the professor.
 * If the backend does not expose it yet, the UI shows a friendly error state.
 */
export function getCommonFreeSlots(id) {
  return request(`/faculty/${encodeURIComponent(id)}/common-slots`);
}
