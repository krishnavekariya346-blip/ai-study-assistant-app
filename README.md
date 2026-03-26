# 📚 AI Study Assistant App (React Native + Expo)

![React Native](https://img.shields.io/badge/React%20Native-Expo-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-ES6-3178C6?logo=typescript&logoColor=white)
![Expo Router](https://img.shields.io/badge/Expo%20Router-Navigation-000000?logo=expo&logoColor=white)
![Gemini API](https://img.shields.io/badge/Gemini%20API-AI%20Summarization-8E44AD)
![AsyncStorage](https://img.shields.io/badge/AsyncStorage-Local%20Storage-F39C12)
![Document Picker](https://img.shields.io/badge/Document%20Picker-.txt%20Upload-27AE60)
![Status](https://img.shields.io/badge/Status-Active-2ECC71)

A modern mobile-first AI-powered study companion built using React Native (Expo) that allows users to upload .txt notes, preview extracted text, generate clean AI summaries, and save them locally for future study sessions.

React Native · TypeScript · Expo Router · Gemini API · AsyncStorage · AI Summarizatio

---

## 📱 About The Project

This app helps students and learners convert long raw text notes into short, structured, easy-to-read summaries using AI.

It is designed to simplify revision and improve productivity by offering a smooth workflow:

- Upload study notes
- Preview extracted text
- Generate AI summaries
- Save previous summaries in history
- Revisit study notes anytime

This project demonstrates:

- File handling in React Native
- AI API integration
- Async local storage
- Mobile UI/UX design
- Real-world student productivity use case

---

## 🚀 Features

### 📄 File Upload & Extraction

- Upload .txt files from device
- Validates only plain text files
- Prevents invalid or empty file uploads
- Displays extracted text preview before analysis

### 🤖 AI Summary Generation

- Analyze uploaded notes using Gemini AI
- Generates:
    - concise summaries
    - bullet-point output
    - short and study-friendly notes
- Makes long text easier to revise


### 👀 Text Preview

- Shows extracted file content before summarization
- Lets user verify notes before AI analysis


### 🕘 Summary History

- Automatically saves generated summaries
- Stores:
    - file name
    - summary
    - date
    - unique record ID
- Allows users to revisit previous study sessions

### 📤 Share Summary

- Share generated AI summaries directly

### 🔄 New Session Support

- Reset the current session and upload a new file easily

### ⏳ Loading Experience

- Professional loading overlay while AI is processing notes

---

## 🎨 UI/UX Highlights

- Clean and modern mobile UI
- Professional card-based design
- AI-focused visual branding
- Smooth note upload experience
- Polished summary presentation
- Beautiful history cards
- Student-friendly and minimal interface

---

## 🛠️ Tech Stack

- ⚛️ React Native (Expo)
- 🧭 Expo Router
- 🧠 Gemini API (OpenAI-Compatible Completion Endpoint)
- 💾 AsyncStorage
- 📄 Expo Document Picker
- 🌐 Axios
- 🎨 @expo/vector-icons
- 🟦 TypeScript

---

## 📂 Project Structure

```

AISTUDYASSISTANCE/
│
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── history.tsx
│   │   └── index.tsx
│   ├── _layout.tsx
│   └── +not-found.tsx
│
├── src/
│   ├── api/
│   │   └── openai.ts
│   │
│   ├── components/
│   │   ├── FilePickerUI.tsx
│   │   ├── LoadingOverlay.tsx
│   │   └── SummaryView.tsx
│   │
│   ├── services/
│   │   ├── fileService.ts
│   │   └── historyService.ts
│   │
│   └── utils/
│       └── constants.ts
│
├── assets/
├── screenshots/
├── components/
├── constants/
├── hooks/
├── scripts/
├── app.json
├── package.json
├── tsconfig.json
└── README.md

```

---

## ⚙️ How It Works

### 1️⃣ Upload Notes

The user selects a .txt file using the document picker.

### 2️⃣ Extract Text

The app reads the file and extracts the full content.

### 3️⃣ Preview Notes

The extracted text is displayed inside the app for verification.

### 4️⃣ Analyze with AI

On clicking Analyze with AI, the text is sent to the Gemini API.

### 5️⃣ Get Summary

The app receives a concise AI-generated summary.

### 6️⃣ Save to History

The summary is stored locally so the user can revisit it later.

---

## 🔐 Data Handling

All summary history is stored locally using AsyncStorage.

### Stored Data Includes:

- Uploaded file name
- Generated summary
- Summary creation date
- Auto-generated record ID

This ensures the app works smoothly without requiring a backend database.

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:
- Node.js
- npm / yarn
- Expo CLI
- Expo Go (optional for mobile testing)

---

## 🚀 Installation

### Clone the Repository

```
git clone https://github.com/krishnavekariya346-blip/ai-study-assistant-app.git
```

### Navigate to Project

```
cd ai-study-assistant-app
```

### Install Dependencies

```
npm install
```

### Start Expo 

```
npx expo start
```

---

## 🔑 API Configuration

Inside:
```
src/api/openai.ts
```

You currently use:
```
const GEMINI_API_KEY = 'YOUR_API_KEY';
```

Replace it with your own Gemini API key.

## 📸 Screenshots

### Home Screen
![Home](./screenshots/home.png)

### Upload / Preview
![Preview](./screenshots/text_AI.png)
![Preview](./screenshots/text_cs.png)
![Preview](./screenshots/text_TM.png)

## LoadingOverlay
![loading](./screenshots/loading.png)

### AI Summary
![Summary](./screenshots/summary_AIEdu.png)
![Summary](./screenshots/summary_CS2.png)
![Summary](./screenshots/summary_TM2.png)

### History
![History](./screenshots/history1.png)
![History](./screenshots/history_ai.png)
![History](./screenshots/history_CS.png)
![History](./screenshots/history_TM.png)


---

## 🧪 Example Use Case

### Input:

A student uploads a .txt file containing:
- lecture notes
- theory content
- project explanation
- revision material

### Output:

The app generates:
- short summary
- bullet-point notes
- cleaner study material
- easy revision-ready format

---

## 🧠 Key Concepts Used

- File upload and extraction in React Native
- API integration using Axios
- AI prompt-based summarization
- Local data persistence using AsyncStorage
- Component-based UI architecture
- Mobile-first user experience

---


## 🌟 Future Improvements

- 📄 Support PDF / DOCX
- 🧠 Flashcard generation
- ❓ Quiz generation from notes
- 🔍 Search in history
- 📥 Export summary as text/PDF
- ⭐ Favorite important summaries
- ☁️ Cloud sync
- 🌙 Dark mode
- 🗂 Category-wise note organization

---

## 👨‍💻 Author

Krishna Vekariya

GitHub:
https://github.com/krishnavekariya346-blip

---

## Acknowledgments

- React Native Docs
- Expo Docs
- Google Gemini API
- AsyncStorage
- Expo Document Picker

---

## 📄 License

This project is licensed for educational and portfolio use.