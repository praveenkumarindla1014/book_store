# 🚀 How to Start the Backend Server

## Quick Start

### Option 1: Using npm (Recommended)
```bash
cd backend
npm start
```

### Option 2: Using Node directly
```bash
cd backend
node Server.js
```

### Option 3: Using the batch file (Windows)
Double-click `start-backend.bat` in the backend folder

## What You Should See

When the server starts successfully, you should see:
```
🚀 BookVerse AI Backend running on http://localhost:5000
📚 Chat endpoint: http://localhost:5000/chat
```

## Verify It's Working

Open your browser and go to: `http://localhost:5000/health`

You should see:
```json
{
  "status": "ok",
  "message": "BookVerse AI Backend is running"
}
```

## Troubleshooting

### Problem: "Cannot find module 'express'"
**Solution:** Run `npm install` in the backend folder

### Problem: "ModuleNotFoundError: No module named 'google.generativeai'"
**Solution:** Run `pip install google-generativeai` or `pip3 install google-generativeai`

### Problem: Port 5000 already in use
**Solution:** 
- Close other applications using port 5000
- Or change the port in `Server.js` (line 54)

### Problem: Python not found
**Solution:** 
- Make sure Python is installed
- Add Python to your system PATH
- On Windows, try using `py` instead of `python`

## Next Steps

Once the backend is running:
1. Open a NEW terminal window
2. Go to the project root
3. Run `npm run dev` to start the frontend
4. Open `http://localhost:5173` in your browser
5. Click "💬 AI Chat" in the navbar

Happy chatting! 💬📚

