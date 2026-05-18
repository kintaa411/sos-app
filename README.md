# 🚨 SOS App

A web application designed to help people in emergency situations. Users fill out a form and instantly get access to relevant emergency contacts based on their situation — whether it's a medical emergency, security threat, or harassment.

## 🌐 Live Demo

[View the app on Vercel](https://sos-app.vercel.app)

---

## ✨ Features

- 📋 **Emergency Form** — Fill in your situation to get the right contacts
- 🏥 **Medical Contacts** — Quick access to medical emergency services
- 🔒 **Security Contacts** — Reach security and police services instantly
- 🛑 **Harassment Contacts** — Find the right support for harassment situations
- 📱 **Responsive Design** — Works on mobile and desktop

---

## 🛠️ Tech Stack

**Frontend:**
- React + Vite
- React Router
- CSS Modules

**Backend:**
- MongoDB (database)

---

## 🚀 Getting Started (Run Locally)

### Prerequisites
- Node.js installed
- MongoDB installed and running locally

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kintaa411/sos-app.git
   cd sos-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root folder:
   ```
   MONGODB_URI=mongodb://localhost:27017/sos-app
   ```

4. **Start the app**
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser

---

## 📁 Project Structure

```
sos-app/
├── src/
│   ├── components/       # Reusable components (Navbar, SOSButton, Map...)
│   ├── pages/            # App pages (Home, Emergency, Contacts)
│   └── styles/           # CSS files
├── .env.local            # Environment variables (not pushed to GitHub)
├── .gitignore
└── vite.config.js
```

---

## 👨‍💻 Author

- GitHub: [@kintaa411](https://github.com/kintaa411)
