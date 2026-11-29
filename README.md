# ProResume - Modern Resume Builder

A lightweight, client-side **Resume Builder** web application built with HTML5, CSS3, and Vanilla JavaScript. Create, customize, and export professional resumes directly from your browser with real-time live previews, switchable templates, and automatic Local Storage persistence.

---

## Features

* **Welcome & Onboarding Screen:** Clean landing screen to capture your full name before launching the workspace.
* **Comprehensive Form Sections:**
  * **Personal Details:** Full name, job title, contact info, LinkedIn/GitHub links, career objective, and optional profile photo upload (stored as Base64).
  * **Education:** Dynamically add or remove multiple degrees, specializations, institutions, passing years, and CGPA/percentages.
  * **Skills:** Categorized inputs for Technical Skills, Programming Languages, Tools & Technologies, and Soft Skills.
  * **Work Experience:** Add multiple roles with company names, dates, and multi-line job descriptions.
  * **Projects:** Showcase personal or academic projects with tech stacks, descriptions, and live/repository links.
  * **Certifications & Achievements:** Highlight credentials, issuing organizations, years, and badge IDs.
* **3 Switchable Resume Templates:**
  1. **Modern Professional:** Clean two-column header with accent borders and structured hierarchy.
  2. **Simple Minimal:** Classic, ATS-friendly centered layout with crisp typography.
  3. **Creative Colorful:** Bold two-column layout featuring a dark sidebar for contact details and skills.
* **Real-Time Live Preview:** Every keystroke immediately updates the A4 resume preview on the right panel.
* **Auto-Save via Local Storage:** Automatically saves progress in your browser so data persists across page reloads.
* **One-Click PDF Export:** Optimized `@media print` styling hides editor controls and formats the resume cleanly for standard A4 printing or saving as a PDF.

---

## Project Structure

You can run the project either as a **Single-File App** (`index.html`) or using the **Modular Multi-File Structure**:

```text
resume-builder/
│
├── index.html          # Main landing page & application layout
├── css/
│   ├── style.css       # Core UI, editor tabs, responsive layout & print styles
│   └── templates.css   # Specific styling for Modern, Minimal, and Creative templates
│
└── js/
    ├── storage.js      # Local Storage management (load, save, reset)
    ├── preview.js      # Live preview and template HTML rendering engine
    ├── dynamic.js      # Dynamic add/remove handlers for form sections
    └── app.js          # Event listeners, tab navigation & app initialization
