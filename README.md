# 🚗 AI Vehicle Image Generator

An enterprise-grade AI-powered vehicle visualization platform built with **Next.js 16**, **React**, **TypeScript**, **Tailwind CSS**, **Google Gemini AI**, and **Hugging Face Inference API**.

The application allows users to configure vehicle specifications, generates an optimized AI prompt, and produces high-quality AI-generated vehicle images through an intelligent image generation pipeline.

---

## ✨ Features

- 🎨 AI-powered vehicle image generation
- 🤖 Intelligent prompt optimization using Gemini AI
- 🚘 Highly customizable vehicle configurator
- 📥 Download generated images
- 🔍 Fullscreen image preview
- 📋 Copy generated prompt
- 📤 Native share support
- ⚡ Real-time generation progress
- 🛡️ Type-safe architecture using TypeScript
- 🏗️ Enterprise-ready service layer architecture
- 📱 Responsive UI

---

## 🏗️ Tech Stack

### Frontend

- Next.js 16 (App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion

### AI Services

- Google Gemini AI
- Hugging Face Inference API (FLUX.1)

### Architecture

- Context API
- Custom Hooks
- Service Layer
- Shared Type System

---

## 📁 Project Structure

```text
src
│
├── app/
│   ├── api/
│   ├── configurator/
│   └── page.tsx
│
├── components/
│   ├── configurator/
│   ├── hero/
│   ├── loading/
│   ├── result/
│   └── ui/
│
├── context/
│
├── hooks/
│
├── lib/
│
└── types/
```

---

## 🚀 Getting Started

### Clone Repository

```bash
git clone https://github.com/avi0427/ai-vehicle-image-generator.git
```

### Navigate

```bash
cd ai-vehicle-image-generator
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file.

```env
GEMINI_API_KEY=your_gemini_api_key

HUGGINGFACE_API_KEY=your_huggingface_api_key
```

### Start Development Server

```bash
npm run dev
```

Application will be available at:

```
http://localhost:3000
```

---

## 🏛️ Architecture

```
User

      │

      ▼

Vehicle Configurator

      │

      ▼

Context API

      │

      ▼

Prompt Service

      │

      ▼

Gemini AI

      │

      ▼

Image Service

      │

      ▼

Hugging Face API

      │

      ▼

Generated Vehicle Image
```

---

## 📸 Screenshots

> Screenshots will be added soon.

---

## ✅ Production Features

- Optimized API routes
- Shared type system
- Modular architecture
- Request validation
- Error handling
- Loading states
- Timeout protection
- Enterprise folder structure

---

## 🔮 Future Improvements

- User authentication
- Image history
- Cloud image storage
- Prompt templates
- Theme support
- Vehicle comparison
- Gallery
- Image upscaling

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Ankit Kanaujiya**

GitHub:
https://github.com/avi0427