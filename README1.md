# 🚀 AI Chat Backend

A scalable backend system similar to ChatGPT, built using NestJS, Prisma, PostgreSQL, and OpenRouter API.

---

## 🔥 Features

- 🔐 JWT Authentication
- 👤 User-specific chat sessions
- 💬 Persistent chat history
- 🧠 Multi-turn conversation (context memory)
- 📡 RESTful API architecture

---

## 🏗️ Tech Stack

- **Backend:** NestJS
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT
- **AI Integration:** OpenRouter API

---

## 📌 API Endpoints

### 🔐 Auth
- `POST /auth/signup` → Register user  
- `POST /auth/signin` → Login user  

### 💬 Chat
- `POST /chat` → Create or continue chat  
- `GET /chat` → Get all chats (sidebar)  
- `GET /chat/:chatId` → Get chat history  

---

## 🧠 Architecture

Client → Controller → Service → AI API  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;↓  
&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;PostgreSQL  

---

## ⚙️ Setup Instructions

### 1. Clone repository
```bash
git clone https://github.com/YOUR_USERNAME/ai-chat-backend.git
cd ai-chat-backend