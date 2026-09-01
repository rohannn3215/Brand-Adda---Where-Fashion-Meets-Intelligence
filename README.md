# BRAND ADDA — FULL-STACK E-COMMERCE & AI PLATFORM

**Tagline**: *"Wear Your Attitude."*

Brand Adda is a full-stack premium clothing e-commerce platform powered by Node.js, Express, MongoDB, React, Vite, Tailwind CSS, and Google Gemini AI.

---

## 📁 Repository Structure

```
Brand Adda/
├── Brand Adda - Frontend/     # React + Vite + Tailwind CSS Glassmorphism Frontend
└── Brand Adda - Backend/      # Node.js + Express + MongoDB + Gemini AI + Razorpay Backend
```

---

## ⚡ Quick Start Guide

### 1. Launch the Backend Server

```bash
cd "Brand Adda - Backend"
npm install
npm run seed       # Seeds database with 40+ products and admin accounts
npm run dev        # Starts API server on http://localhost:5000
```

### 2. Launch the Frontend Application

```bash
cd "Brand Adda - Frontend"
npm install
npm run dev        # Starts React frontend on http://localhost:5173
```

---

## ✨ AI Features

1. **AI Fashion Stylist** (`POST /api/ai/fashion-stylist`): Understands customer's fashion requirements, style preference, and budget, extracting structured intent via Google Gemini AI, and recommends real products from the MongoDB catalog with server-verified prices and totals.
2. **AI Natural Language Product Search** (`POST /api/ai/search`): Converts queries like *"Something comfortable and stylish for college under ₹1500"* into structured filters and matches catalog items.
