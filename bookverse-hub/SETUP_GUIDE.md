# 📚 BookVerse Hub - Complete Setup Guide

## Prerequisites

Before starting, make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download here](https://www.python.org/downloads/)
- **npm** (comes with Node.js)

## Step-by-Step Setup

### Step 1: Install Frontend Dependencies

Open a terminal in the project root directory and run:

```bash
npm install
```

This will install all React and frontend dependencies.

### Step 2: Install Backend Dependencies

#### 2.1 Install Python Dependencies

```bash
cd backend
pip install -r requirements.txt
```

If `pip` doesn't work, try `pip3`:
```bash
pip3 install -r requirements.txt
```

#### 2.2 Install Node.js Dependencies for Backend

```bash
npm install
```

### Step 3: Start the Backend Server

Make sure you're in the `backend` directory:

```bash
cd backend
npm start
```

You should see:
```
🚀 BookVerse AI Backend running on http://localhost:5000
📚 Chat endpoint: http://localhost:5000/chat
```

**Keep this terminal window open!** The backend server needs to keep running.

### Step 4: Start the Frontend Server

Open a **NEW terminal window** and navigate to the project root:

```bash
cd C:\Users\prave\OneDrive\Desktop\practise\book_store\bookverse-hub
npm run dev
```

You should see:
```
  VITE v7.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🎉 You're All Set!

### Access Your Application:

1. **Frontend**: Open `http://localhost:5173` in your browser
2. **Backend API**: Running on `http://localhost:5000`

### How to Use:

1. **Login/Signup**: 
   - Go to `http://localhost:5173`
   - Create an account or login
   
2. **Browse Books**:
   - View all books on the Home page
   - Filter by category (Comedy, Horror, Thriller, Comics)
   - Click on any book to see details

3. **AI Chat**:
   - Click "💬 AI Chat" in the navbar
   - Ask questions like:
     - "Recommend me a comedy book"
     - "What is 'Haunted Nights' about?"
     - "Explain the characters in Spider-Man Adventures"

## Troubleshooting

### Backend Issues:

**Problem**: `python: command not found`
- **Solution**: Use `python3` instead of `python`, or add Python to your PATH

**Problem**: `ModuleNotFoundError: No module named 'google.generativeai'`
- **Solution**: Run `pip install google-generativeai` or `pip3 install google-generativeai`

**Problem**: Port 5000 already in use
- **Solution**: Kill the process using port 5000 or change the port in `backend/Server.js`

### Frontend Issues:

**Problem**: `npm: command not found`
- **Solution**: Install Node.js from [nodejs.org](https://nodejs.org/)

**Problem**: Port 5173 already in use
- **Solution**: Vite will automatically use the next available port, or kill the process using 5173

**Problem**: Cannot connect to backend
- **Solution**: Make sure the backend server is running on port 5000

## Quick Commands Reference

### Start Backend (Terminal 1):
```bash
cd backend
npm start
```

### Start Frontend (Terminal 2):
```bash
npm run dev
```

### Stop Servers:
- Press `Ctrl + C` in each terminal window

## Project Structure

```
bookverse-hub/
├── backend/           # Backend server (Node.js + Python)
│   ├── ai.py         # Gemini AI integration
│   ├── Server.js      # Express server
│   └── package.json   # Backend dependencies
├── src/              # Frontend React app
│   ├── components/    # React components
│   ├── pages/         # Page components
│   ├── data/          # Book data
│   └── App.jsx        # Main app component
└── package.json       # Frontend dependencies
```

## Need Help?

If you encounter any issues:
1. Check that both servers are running
2. Verify all dependencies are installed
3. Check the browser console (F12) for errors
4. Check the terminal for error messages

Happy Reading! 📚✨

