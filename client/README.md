# Professor Finder

# FindMyProf - Frontend Only (Hackathon MVP)

You are an expert React frontend engineer and UI/UX designer.

Your task is to build ONLY the frontend for my project.

=========================================================

🚨 IMPORTANT CONSTRAINTS

=========================================================

DO NOT generate:

- Express backend

- Node backend

- Authentication

- Login page

- Signup page

- Admin dashboard

- Database

- Prisma

- MongoDB

- Firebase

- Supabase

- Mock backend

- Fake APIs

The backend already exists.

DO NOT modify backend architecture.

The frontend MUST consume the existing backend.

Use fetch().

Assume these endpoints already exist.

GET /faculty

GET /faculty/:id

POST /ocr/upload

Do NOT invent extra backend endpoints unless absolutely necessary.

If additional endpoints would improve the application, clearly mark them as OPTIONAL comments only.

=========================================================

PROJECT

=========================================================

Project Name

FindMyProf

Problem Statement

Students waste a lot of time searching for professors across campus because they don't know whether the professor is available.

FindMyProf helps students quickly identify professors, view their availability, and discover common free slots between student and professor schedules.

OCR timetable upload is an OPTIONAL enhancement only.

The core product is finding professors efficiently.

=========================================================

DESIGN STYLE

=========================================================

Modern

Minimal

Professional

University application

Clean

Elegant

Responsive

Fast

White background

Primary color:

Blue

Secondary:

Light Gray

Cards:

Rounded

Soft shadows

Hover effects

Smooth transitions

Professional typography

=========================================================

PAGES

=========================================================

Create these pages.

---------------------------------

1. HOME

Navigation

FindMyProf logo/title

Simple navigation

Hero section

Title

Find Your Professor Instantly

Subtitle

Compare schedules and discover common free slots in seconds.

Primary Button

Find a Professor

Below hero

Feature cards

Fast Search

Schedule Matching

Live Availability

Responsive layout

---------------------------------

2. FACULTY LIST PAGE

Search bar

Filter by department (optional)

Grid of professor cards

Each card contains

Professor Name

Department

Cabin Number

Current Status

Available Until

Button

View Details

Cards should animate slightly on hover.

---------------------------------

3. PROFESSOR DETAILS PAGE

Display

Professor Name

Department

Cabin Number

Current Status

Available Until

Large primary button

Find Common Free Slot

Reserve a section below for displaying API results.

Display loading states.

Display error states.

---------------------------------

4. RESULT SECTION

Show

Common Free Slots

Group by weekday.

Example

Monday

10:00 AM – 11:00 AM

Tuesday

2:00 PM – 3:00 PM

If no slots exist

Display

"No common free slots found."

Use attractive cards.

=========================================================

OPTIONAL OCR SECTION

=========================================================

Small upload card.

Title

Import Faculty Timetable

Image upload button

Description

Upload a timetable image to automatically import professor schedules.

This feature is OPTIONAL.

Keep it visually separated from the main workflow.

=========================================================

TECHNICAL REQUIREMENTS

=========================================================

Use

React

Vite

React Router

Functional Components

Hooks

Fetch API

Plain CSS OR CSS Modules

NO Tailwind unless absolutely necessary.

NO Redux.

NO Context API unless absolutely necessary.

=========================================================

FOLDER STRUCTURE

=========================================================

Organize code professionally.

src/

components/

Navbar

FacultyCard

SearchBar

AvailabilityBadge

LoadingSpinner

pages/

Home

Faculty

ProfessorDetails

services/

api.js

styles/

assets/

=========================================================

CODE QUALITY

=========================================================

Generate COMPLETE runnable code.

Do NOT leave placeholders.

Do NOT write

// TODO

// Implement later

Everything should compile.

Proper imports.

Proper exports.

Professional component organization.

=========================================================

RESPONSIVENESS

=========================================================

Desktop

Tablet

Mobile

All layouts should adapt cleanly.

=========================================================

HACKATHON PRIORITY

=========================================================

This is a hackathon MVP.

Prioritize:

Speed

Usability

Professional appearance

Simple architecture

Maintainability

Avoid unnecessary complexity.

=========================================================

OUTPUT

=========================================================

Generate the COMPLETE React frontend project with all files ready to run inside an existing Vite project.

Do NOT generate backend code.

Do NOT change backend APIs.

Assume backend already works.

The frontend should be polished enough for a university hackathon demonstration.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://professor-finder-buddy.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/41e16024-6cec-4c83-9cc8-7d6c0405b9c3).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
