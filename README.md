# ProjectPrototype1
# 🎓 FindMyProf

FindMyProf is a decoupled full-stack web platform designed to digitize university faculty timetables and track real-time availability. It uses Optical Character Recognition (OCR) powered by the Google Gemini API to parse image-based timetables into strictly structured JSON for downstream database ingestion.

## 🚀 Features

*   **Automated Timetable Digitization:** Upload images of faculty schedules and instantly convert them into structured data.
*   **Real-time Availability:** Students can check if a professor is currently `BUSY`, `FREE`, `IN_CLASS`, or `IN_OFFICE`.
*   **LLM-Powered OCR:** Utilizes `gemini-3.5-flash` for high-accuracy, multimodal data extraction.
*   **Decoupled Microservice Architecture:** Clean separation of concerns between the frontend UI, backend OCR engine, and database layer.

## 🏗️ Architecture & Tech Stack

*   **Backend / OCR Engine:** Node.js, Express.js
    *   `multer` (in-memory buffering to avoid disk I/O)
    *   `@google/genai` (Google Gemini SDK)
    *   `cors`, `dotenv`
*   **Database (Target):** PostgreSQL / MongoDB
*   **Frontend (Target):** React / Next.js with Tailwind CSS

## 🛠️ Local Development Setup

### 1. Prerequisites
*   Node.js (v18+)
*   A Google Gemini API Key

### 2. Installation
Clone the repository and install the backend dependencies:
```bash
git clone <repository-url>
cd FindMyProf
npm install
```

### 3. Environment Variables
Create a `.env` file in the root directory and add the following:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5001
```

### 4. Running the Server
Start the development server with hot-reloading:
```bash
npm run dev
```
*(Ensure `nodemon` is installed and mapped to `dev` in your `package.json`)*

## 📡 API Endpoints

### `POST /api/ocr/upload`
Accepts a `multipart/form-data` upload with a field named `image`. Sends the image buffer to Gemini and returns parsed JSON.

**Expected JSON Response Form:**
```json
{
  "facultyName": "John Doe",
  "department": "Computer Science",
  "schedule": [
    {
      "dayOfWeek": "Monday",
      "startTime": "09:00",
      "endTime": "10:30",
      "status": "BUSY",
      "courseCode": "CS101",
      "room": "Room 402"
    }
  ]
}
```

## 🐛 Known Quirks & Troubleshooting

*   **Cursor IDE / VS Code Terminal won't open:** If you are starting a fresh project and the integrated terminal shortcut (`Cmd + ~` / `Ctrl + ~`) is unresponsive, it's because the IDE lacks an active workspace. **Fix:** Open the folder explicitly via `File > Open Folder...` (`Cmd + O`), or force the terminal open via the Command Palette (`Cmd + Shift + P` -> `View: Toggle Terminal`).
