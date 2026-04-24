# Janakpur Community College Website Project (Next.js + Tailwind)

## 📌 Project Overview

This project is a fully responsive website for **Janakpur Community College (JCC)** built using:

* Next.js (latest App Router)
* Tailwind CSS
* TypeScript

The design follows the official logo color system for UI consistency.

---

## 🏫 College Information

**Name:** Janakpur Community College
**Location:** Ramanand Chowk, Janakpurdham, Nepal
**Established:** 2022

### Description

Janakpur Community College is a community-based institution focused on providing affordable, quality, and career-oriented education with practical and technical learning approaches.

---

## 🎓 Programs Offered

* Bachelor of Information Technology (BIT)
* B.Sc. Agriculture
* Bachelor of Social Work (BSW)

---

## 🎯 Vision

To provide accessible, high-quality education and become a leading academic institution.

## 🎯 Mission

* Deliver practical and technical education
* Empower students with real-world skills
* Support community development

---

## 🎨 Design System

### Colors

```css
:root {
  --primary: #0F3A44;
  --secondary: #C23A3A;
  --background: #F5F7F8;
  --white: #FFFFFF;
  --text: #333333;
  --muted: #7A8A8F;
}
```

### Usage

* Primary → Navbar, Footer
* Secondary → Buttons, CTA
* Background → Sections
* White → Cards
* Text → Content

---

## 🧱 Tech Stack

* Next.js 14+
* Tailwind CSS
* TypeScript
* Framer Motion (optional)

---

## 📁 Folder Structure

```
/app
  /about
  /courses
  /admissions
  /contact
  /layout.tsx
  /page.tsx

/components
  Navbar.tsx
  Footer.tsx
  Hero.tsx
  CourseCard.tsx
  CTA.tsx

/public
  /images

/styles
  globals.css
```

---

## 📄 Pages

### 🏠 Home

* Hero Section
* About Preview
* Courses Overview
* Why Choose Us
* CTA

### 🏫 About

* History
* Vision & Mission
* College Overview

### 🎓 Courses

* BIT
* BSc Agriculture
* BSW

Each course includes:

* Description
* Duration
* Career Opportunities

### 📝 Admissions

* Eligibility (10+2 required)
* Admission Process
* Apply CTA

### 📞 Contact

* Address
* Phone
* Contact Form
* Map

---

## 💡 UI Guidelines

### Buttons

```
bg-secondary text-white px-6 py-3 rounded-lg hover:opacity-90
```

### Cards

```
bg-white shadow-md rounded-xl p-6
```

### Layout

```
max-w-6xl mx-auto px-6 md:px-12
```

### Grid

```
grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6
```

---

## 📱 Responsive Rules

* Mobile-first design
* Collapsible navbar
* Flexible grid system
* Scalable typography

---

## ⚡ Example Components

### Navbar

```tsx
export default function Navbar() {
  return (
    <nav className="bg-[#0F3A44] text-white p-4 flex justify-between">
      <h1 className="font-bold">JCC</h1>
      <div className="space-x-4 hidden md:block">
        <a href="/">Home</a>
        <a href="/courses">Courses</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}
```

### Hero

```tsx
export default function Hero() {
  return (
    <section className="bg-[#F5F7F8] py-20 text-center">
      <h1 className="text-4xl font-bold text-[#0F3A44]">
        Janakpur Community College
      </h1>
      <p className="mt-4 text-gray-600">
        Quality Education for a Better Future
      </p>
      <button className="mt-6 bg-[#C23A3A] text-white px-6 py-3 rounded-lg">
        Apply Now
      </button>
    </section>
  );
}
```

---

## 🚀 Deployment

* Platform: Vercel
* Domain: janakpurcollege.com

---

## 🔮 Future Enhancements

* Online admission system
* Student portal
* CMS integration
* Event & notice board

---

## ✅ Goal

Build a clean, modern, responsive college website with consistent UI, scalable structure, and strong branding.
