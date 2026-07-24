# Project Setup - AuditURL (Personal Notes)

## Objective
Build a full-stack web application that audits a website URL and generates a report about the website.

## Tech Stack
Frontend: React + Vite + Tailwind CSS + Axios
Backend: Node.js + Express
Communication: REST API
Environment Variables: dotenv

## Step 1: Create the Project Folder
Create a root folder that will contain both the frontend and backend.

PagePlus/

This folder is called the root directory of the project.

Open this folder in VS Code.

File
→ Open Folder
→ PagePlus

or

code PagePlus

## Step 2: Create Frontend and Backend

Inside the root folder create two folders.

PagePlus
│
├── frontend
└── backend
Why?

Keeping frontend and backend separate makes the project cleaner.

Frontend contains React code.
Backend contains Express server code.

This is one of the most common structures used in MERN applications.

## Step 3: Initialize the Frontend

Move into the frontend folder.

cd frontend

Create a React project using Vite.

npm create vite@latest .

Choose

Framework
React

Variant
JavaScript

Why Vite? Vite is much faster than Create React App because it uses native ES modules and faster development builds.

## Step 4: Install Axios

Install Axios.
npm install axios

Why? Axios is used to make HTTP requests from the frontend to the backend.

Example:

axios.post("http://localhost:3000/api/audit", {
    url
});

Without Axios, React cannot communicate with the Express server (unless using the Fetch API).

## Step 5: Install Tailwind CSS

Install Tailwind.

npm install tailwindcss @tailwindcss/vite

Open

vite.config.js

Import Tailwind.

import tailwindcss from "@tailwindcss/vite";

Add the plugin.

plugins: [
    react(),
    tailwindcss()
]

Open

src/index.css

Add

@import "tailwindcss";

Why? Tailwind is a utility-first CSS framework that lets you build UI without writing separate CSS files.

## Step 6: Initialize Backend

Return to the project root.

cd ..

Move into backend.

cd backend

Initialize Node.

npm init -y

What does this do?

Creates

package.json

which stores

project name
dependencies
scripts
version
metadata

## Step 7: Install Backend Packages

Install required packages.

npm install express cors dotenv
Express

Creates the backend server.

Example

const express = require("express");

CORS

Allows frontend and backend running on different ports to communicate.

Without it, the browser blocks requests.

dotenv

Loads environment variables from a .env file.

Example

PORT=3000

Then

process.env.PORT

## Step 8: Create the Backend Source Folder

Inside backend create

src

Why?

Instead of placing every file directly inside backend, all source code stays inside one folder.

Only configuration files like package.json remain outside.


## Final Project Structure
PagePlus/
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── components/
│   │   │   ├── AuditForm.jsx
│   │   │   ├── HeroSection.jsx
│   │   │   ├── ErrorDialog.jsx
│   │   │   └── ReportCard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   │
│   ├── src/
│   │   │
│   │   ├── controllers/
│   │   │   └── auditController.js
│   │   │
│   │   ├── routes/
│   │   │   └── auditRoutes.js
│   │   │
│   │   ├── services/
│   │   │   ├── auditService.js
│   │   │   ├── securityAnalyzer.js
│   │   │   ├── seoAnalyzer.js
│   │   │   ├── urlValidator.js
│   │   │   └── websiteExtractor.js
│   │   │
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── package.json
│   └── .env
│
└── README.md (optional)

## Purpose of Each File

### Frontend

### components/
Contains reusable UI components.

AuditForm.jsx
Input field for website URL.
Sends the URL to the backend.

HeroSection.jsx
Landing section of the application.
Displays title, description, and the audit form.

ReportCard.jsx
Displays the audit results returned by the backend.

ErrorDialog.jsx
Shows validation or server errors in a user-friendly way.

App.jsx
The root React component.
It combines all major components into one application.

main.jsx
The React entry point.
It renders <App /> into the browser.

index.css
Contains global CSS and imports Tailwind.

### Backend

#### controllers/
The controller receives the HTTP request from the client, extracts the request data, and decides which service should handle the business logic. It then sends the final response back to the client.

Example:

Request
↓

Controller
↓

Service
↓

Controller

↓

Response
routes/

Defines the application's API endpoints and maps each route to the appropriate controller.

Example:

POST /api/audit

calls

auditController.audit()

#### services/

Contains the business logic. Instead of writing all processing inside the controller, each responsibility is placed in a separate service.

auditService.js — Coordinates the complete audit process by invoking the other services.
websiteExtractor.js — Downloads the website's HTML so it can be analyzed.
urlValidator.js — Checks whether the provided URL is valid and reachable.
seoAnalyzer.js — Examines SEO-related elements such as the page title, meta description, and heading tags.
securityAnalyzer.js — Performs security checks, for example whether HTTPS is used or if important security headers are present.

Keeping these responsibilities separate makes the code easier to maintain, test, and extend.

app.js

Configures the Express application by registering middleware (such as CORS and JSON parsing) and mounting API routes. It prepares the application but does not start the server.

server.js

The application's entry point. It imports the configured Express app and starts listening on the configured port.

## Development Flow

For this project, each request follows this sequence:

User
   │
   ▼
React Frontend
   │
   ▼
Axios
   │
   ▼
Express Route
   │
   ▼
Controller
   │
   ▼
Audit Service
   │
   ├────────► URL Validator
   ├────────► Website Extractor
   ├────────► SEO Analyzer
   └────────► Security Analyzer
   │
   ▼
Controller
   │
   ▼
JSON Response
   │
   ▼
React
   │
   ▼
Report Card