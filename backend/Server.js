const express = require("express");
const cors = require("cors");
const { spawn } = require("child_process");
const path = require("path");

const app = express();

// CORS configuration - allow all origins for development
app.use(cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// POST /chat endpoint
app.post("/chat", (req, res) => {
    console.log("Received chat request with", req.body.messages?.length || 0, "messages");
    
    const messages = req.body.messages || [];

    // Get the path to ai.py
    const aiScriptPath = path.join(__dirname, "ai.py");
    console.log("Python script path:", aiScriptPath);

    // Determine Python command (try python3 first, then python)
    const pythonCmd = process.platform === "win32" ? "python" : "python3";
    console.log("Using Python command:", pythonCmd);
    
    // Spawn Python process
    const py = spawn(pythonCmd, [aiScriptPath], {
        shell: true,
        stdio: ['pipe', 'pipe', 'pipe'],
        cwd: __dirname
    });

    let output = "";
    let errorOutput = "";

    py.stdout.on("data", (data) => {
        const text = data.toString();
        output += text;
        console.log("Python stdout:", text.substring(0, 100));
    });

    py.stderr.on("data", (data) => {
        const text = data.toString();
        errorOutput += text;
        console.error("Python stderr:", text);
    });

    py.on("close", (code) => {
        console.log("Python process closed with code:", code);
        if (code !== 0) {
            console.error("Error output:", errorOutput);
            res.status(500).json({ 
                reply: "I apologize, but I'm having trouble processing your request. Please make sure Python and google-generativeai are installed correctly. Error: " + errorOutput.substring(0, 200),
                error: errorOutput 
            });
        } else {
            const reply = output.trim();
            if (!reply) {
                console.log("No output from Python, sending default message");
                res.json({ reply: "I'm here to help! What would you like to know about our books?" });
            } else {
                console.log("Sending reply:", reply.substring(0, 100));
                res.json({ reply: reply });
            }
        }
    });

    py.on("error", (err) => {
        console.error("Failed to start Python process:", err);
        res.status(500).json({ 
            reply: "I apologize, but I couldn't start the AI service. Please make sure Python is installed and accessible. Error: " + err.message,
            error: err.message 
        });
    });

    // Send messages to Python script
    try {
        const messagesJson = JSON.stringify(messages);
        py.stdin.write(messagesJson);
        py.stdin.end();
        console.log("Sent messages to Python script");
    } catch (err) {
        console.error("Error writing to Python stdin:", err);
        res.status(500).json({ 
            reply: "Error sending request to AI service: " + err.message,
            error: err.message 
        });
    }
});

// Health check endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok", message: "BookVerse AI Backend is running" });
});

const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 BookVerse AI Backend running on http://localhost:${PORT}`);
    console.log(`📚 Chat endpoint: http://localhost:${PORT}/chat`);
    console.log(`💚 Health check: http://localhost:${PORT}/health`);
    console.log(`\n✅ Server is ready to accept connections!\n`);
});

// Handle server errors
app.on("error", (err) => {
    console.error("Server error:", err);
});

// Graceful shutdown
process.on("SIGTERM", () => {
    console.log("SIGTERM received, shutting down gracefully");
    process.exit(0);
});
