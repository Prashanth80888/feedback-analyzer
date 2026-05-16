# Supervisor Feedback Analyzer — Trinethra Module

An AI-powered full-stack analytics platform built for DeepThought’s Trinethra ecosystem to assist psychology interns and TPMs in evaluating Fellow performance through supervisor feedback transcripts.

This application uses a locally running LLM via Ollama to transform unstructured supervisor conversations into structured behavioral analysis, KPI mapping, rubric scoring, gap detection, and actionable follow-up insights.

---

# Overview

Supervisor feedback analysis at DeepThought is traditionally a manual workflow that involves reading long transcripts, extracting behavioral evidence, mapping it against internal performance rubrics, identifying organizational impact, and preparing assessment summaries.

This project automates that workflow using local LLM inference while keeping the human reviewer in control of the final evaluation.

The platform analyzes transcripts and generates:

- Extracted behavioral evidence
- Rubric-based performance scoring
- KPI impact mapping
- Gap analysis
- Suggested follow-up questions

The application is designed as a production-style SaaS dashboard with a modern UI, modular architecture, and scalable backend structure.

---

# Key Features

## AI-Powered Transcript Analysis

- Uses Ollama with `llama3.2`
- Fully local AI inference
- No cloud APIs
- No external AI services

---

## Structured Evidence Extraction

The system extracts:

- direct transcript quotes
- positive/negative/neutral signals
- assessment dimensions
- behavioral interpretations

---

## Intelligent Rubric Scoring

The application evaluates Fellows using DeepThought’s internal 1–10 rubric system.

Includes:
- score
- label
- performance band
- confidence
- detailed justification

---

## KPI Mapping

Maps transcript evidence to business KPIs:

- Lead Generation
- Lead Conversion
- Upselling
- Cross-selling
- NPS
- PAT
- TAT
- Quality

---

## Gap Detection Engine

Detects missing assessment dimensions:

- execution
- systems building
- KPI impact
- change management

---

## Follow-Up Question Generation

Generates intelligent next-step interview questions for psychology interns.

---

## Modern SaaS UI

Includes:
- animated landing page
- dashboard analytics UI
- glassmorphism cards
- scroll animations
- Framer Motion interactions
- responsive layouts
- modern enterprise styling

---

# Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS v4
- Framer Motion
- Axios
- React Router DOM
- Lucide React
- React Hot Toast

---

## Backend

- Node.js
- Express.js
- Axios
- Nodemon
- dotenv
- cors

---

## AI Layer

- Ollama
- llama3.2 model
- Local inference engine

---

# Architecture

```text
Frontend (React + Vite)
        ↓
Express Backend API
        ↓
Prompt Builder
        ↓
Ollama Local API
        ↓
llama3.2 Model
        ↓
Structured JSON Response
        ↓
Frontend Dashboard
```

---

# Business Logic

The system distinguishes between:

## Layer 1 — Task Execution

Examples:
- attending meetings
- following up
- assigned operational work
- coordination
- helping supervisors

---

## Layer 2 — Systems Building

Examples:
- SOP creation
- trackers
- workflows
- dashboards
- accountability systems

Critical Rule:

> If the Fellow leaves tomorrow and nothing survives independently, then it is NOT systems building.

---

# Most Important Evaluation Boundary

## Score 6

Reliable executor of assigned work.

- dependable
- completes assigned tasks
- high trust
- efficient execution

BUT:
does not independently identify organizational problems.

---

## Score 7

Independent problem identifier.

- spots patterns
- identifies inefficiencies
- expands scope independently
- proactive operational thinking

The platform strongly enforces this distinction during prompt engineering.

---

# Project Goals

- Reduce manual analysis time
- Improve consistency in evaluation
- Assist psychology interns
- Standardize transcript interpretation
- Create structured organizational insights
- Build a scalable AI-assisted evaluation workflow

---

# UI/UX Design Goals

The application is designed as a modern AI SaaS platform.

Design principles:
- premium dashboard aesthetics
- enterprise analytics feel
- modern animations
- smooth scrolling
- elegant spacing
- glassmorphism UI
- reusable component architecture

---

# Installation

## Clone Repository

```bash
git clone <repository-url>
cd supervisor-feedback-analyzer
```

---

# Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

# Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

---

# Ollama Setup

Install Ollama:

https://ollama.com

---

## Pull llama3.2 Model

```bash
ollama pull llama3.2
```

---

## Verify Ollama

```bash
ollama run llama3.2
```

---

# Tailwind CSS Setup

This project uses the latest official Tailwind CSS v4 + Vite integration.

No:
- tailwind.config.js
- postcss.config.js

Installation method:

```bash
npm install tailwindcss @tailwindcss/vite
```

---

# API Endpoint

## Analyze Transcript

```http
POST /api/analyze
```

Request Body:

```json
{
  "transcript": "Supervisor transcript text..."
}
```

---

# Expected AI Response

```json
{
  "score": {},
  "evidence": [],
  "kpiMapping": [],
  "gaps": [],
  "followUpQuestions": []
}
```

---

# Production-Level Features

- Modular architecture
- Clean separation of concerns
- Reusable services
- Prompt engineering layer
- JSON sanitization
- Structured response parsing
- Error middleware
- Responsive UI
- Scroll animations
- Modern dashboard design

---

# Development Philosophy

This project focuses on:

- AI integration quality
- product thinking
- prompt engineering
- clean architecture
- scalable frontend structure
- maintainable backend design
- production-ready UI patterns

---

# Future Improvements

Potential enhancements:

- transcript upload support
- PDF export
- editable AI analysis
- score comparison history
- analytics dashboard
- multi-model support
- transcript highlighting
- AI confidence visualization
- collaborative review system

---

# Learning Outcomes

This project demonstrates:

- Full-stack engineering
- AI systems integration
- Prompt engineering
- SaaS architecture
- REST API development
- Modern React architecture
- Tailwind CSS v4 workflow
- Production UI design
- Local LLM integration

---

# Author

Developed as part of the DeepThought Software Developer Internship Assignment.

---

# License

This project is intended for educational and evaluation purposes.