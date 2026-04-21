Build a modern, production-ready SaaS web application called "Targetix AI".

## 🚨 TECH STACK (STRICT REQUIREMENTS)

* Use Next.js (latest version, App Router)
* Use React Server Components where appropriate
* Use Tailwind CSS (latest version)
* Use TypeScript
* Use clean scalable folder structure (app directory)
* Component-based architecture

---

## 🌍 LANGUAGE & LAYOUT

* The entire UI MUST be in Arabic
* Use RTL (right-to-left) layout across the whole app
* Use a modern Arabic-friendly font (like Cairo or IBM Plex Arabic)
* Ensure proper RTL spacing, alignment, and UX (not just flipped layout)

---

## 🧠 PROJECT IDEA

Targetix AI is an AI-powered platform that helps researchers identify biological targets (proteins) for designing safer and more effective pesticides.

The system:

* Analyzes protein data from databases (NCBI & UniProt)
* Compares insect proteins vs human proteins
* Identifies selective targets (affect insects but not humans)
* Suggests potential inhibitory compounds

---

## 🎯 CORE FEATURES

### 1. Landing Page (Public)

* Arabic hero section with strong headline
* CTA buttons (ابدأ الآن / تجربة الآن)
* Sections:

  * كيف يعمل النظام (steps)
  * الفوائد (سرعة، أمان، تقليل التكلفة)
  * الفئات المستهدفة
* Modern biotech/AI visual style

---

### 2. Dashboard (Authenticated UI - mock only)

#### A. Protein Analysis Page

* Inputs:

  * Protein ID or sequence
  * Select source (NCBI / UniProt)
* Button: "تحليل البروتين"
* Output:

  * Protein details (اسم، وظيفة، بنية)
  * Similarity score with human proteins
  * Safety indicator (آمن / خطر)
* Include charts or visual indicators

---

#### B. Target Selection Page

* List of analyzed proteins
* Ranking system:

  * Best targets based on selectivity
* Filters:

  * مستوى الأمان
  * نوع البروتين
* Highlight recommended targets clearly

---

#### C. Compound Suggestions Page

* Cards for suggested compounds
* Each card includes:

  * اسم المركب
  * درجة الفعالية
  * Binding score (mock)
* Button: simulate docking (UI only)

---

#### D. Results & Reports Page

* Summary of:

  * Selected protein target
  * Suggested compounds
* Clean scientific report layout
* Export to PDF button (UI only)

---

## 🧩 COMPONENTS

* Reusable UI components:

  * Cards
  * Tables
  * Badges (آمن / خطر / موصى به)
  * Charts (bar / radial)
  * Progress indicators

---

## 🎨 DESIGN SYSTEM

* Dark mode first
* Colors:

  * Background: deep navy / black
  * Accent: blue + subtle green (biotech feel)
* Use soft shadows or glassmorphism
* Clean, minimal, futuristic SaaS style

---

## ⚙️ ADDITIONAL REQUIREMENTS

* Fully responsive
* Clean code and readable structure
* Use mock data (no backend needed)
* Organize code for future scalability (API integration later)

---

## 🏁 GOAL

Create a polished MVP suitable for:

* Graduation project demo
* AI SaaS prototype
* Scientific research tool UI

Make the UI feel premium, modern, and credible for biotech/AI usage.
