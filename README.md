# AI Interview Preparation Platform

A full-stack web app for interview preparation, with AI-generated interview questions and a coding practice module.

# My Contribution

This project is built on an existing interview preparation app from a tutorial. I added the coding practice module:

- Coding problems with statements and difficulty levels
- Monaco-based code editor supporting multiple languages

# Features

- User registration and login (from the base app)
- AI-generated interview preparation (from the base app)
- Coding practice module (added by me)

# Tech Stack

React, Vite, SCSS, Node.js, Express.js, MongoDB, Google Gemini API

# How to Run

Create `Backend/.env`:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret
GOOGLE_GENAI_API_KEY=your_api_key
```

Backend:

```bash
cd Backend
npm install
node seed/codingQuestions.seed.js
node server.js
```

Frontend (in a second terminal):

```bash
cd Frontend
npm install
npm run dev
```

# Author

Sakshi Pandey, 2026 ECE graduate
[LinkedIn](https://linkedin.com/in/sakshi-pandey-0451ba260)
