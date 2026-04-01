# BookVerse AI Backend Setup

## Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

## Quick Start (Windows)

**Option 1: Use the batch file (Easiest)**
```bash
cd backend
start-backend.bat
```

**Option 2: Manual Start**
```bash
cd backend
npm install
npm start
```

## Installation Steps

### 1. Install Python Dependencies
```bash
cd backend
pip install -r requirements.txt
```

**If pip doesn't work, try:**
```bash
pip3 install -r requirements.txt
```

**Or install directly:**
```bash
pip install google-generativeai
```

### 2. Install Node.js Dependencies
```bash
npm install
```

This will install:
- express (web server)
- cors (cross-origin resource sharing)

### 3. Start the Backend Server
```bash
npm start
```

You should see:
```
🚀 BookVerse AI Backend running on http://localhost:5000
📚 Chat endpoint: http://localhost:5000/chat
💚 Health check: http://localhost:5000/health
✅ Server is ready to accept connections!
```

### 4. Test the Connection
In a new terminal:
```bash
cd backend
node test-connection.js
```

Or visit in browser: `http://localhost:5000/health`

## API Endpoints

### POST /chat
Send chat messages to the AI assistant.

**Request Body:**
```json
{
  "messages": [
    {"role": "user", "content": "Recommend me a comedy book"}
  ]
}
```

**Response:**
```json
{
  "reply": "Based on your interest in comedy, I recommend..."
}
```

### GET /health
Health check endpoint to verify the server is running.

## Features

- ✅ Book recommendations based on user interests
- ✅ Story explanations and summaries
- ✅ Character explanations
- ✅ Doubt clarification
- ✅ Only recommends books from BookVerse Hub database
- ✅ Friendly and conversational AI assistant

## Troubleshooting

### Backend won't start

**Problem**: `python: command not found`
- **Solution**: Make sure Python is installed and in your PATH
- Test: Run `python --version` in terminal
- Windows: Reinstall Python and check "Add Python to PATH" during installation

**Problem**: `ModuleNotFoundError: No module named 'google.generativeai'`
- **Solution**: Install the package
  ```bash
  pip install google-generativeai
  ```
  Or:
  ```bash
  pip3 install google-generativeai
  ```

**Problem**: Port 5000 already in use
- **Solution**: 
  1. Find what's using port 5000: `netstat -ano | findstr :5000`
  2. Kill the process or change PORT in Server.js

**Problem**: `npm: command not found`
- **Solution**: Install Node.js from [nodejs.org](https://nodejs.org/)

### Backend starts but frontend can't connect

1. **Check if backend is running**: Visit `http://localhost:5000/health` in browser
2. **Check CORS**: The backend allows all origins, so this shouldn't be an issue
3. **Check firewall**: Make sure Windows Firewall isn't blocking port 5000
4. **Check console**: Look at backend terminal for error messages

### Python script errors

**Problem**: Python script exits with error code
- **Solution**: Check the error output in the backend terminal
- Common issues:
  - Missing API key (check `ai.py` line 6)
  - Network issues connecting to Gemini API
  - Invalid API key format

### Testing

Test the backend health endpoint:
```bash
curl http://localhost:5000/health
```

Or use the test script:
```bash
node test-connection.js
```

