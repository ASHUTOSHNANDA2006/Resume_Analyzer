const express = require('express'); // 1. Import Express
const cors = require('cors');       // 2. Import CORS
const cookieParser = require('cookie-parser');

const app = express();              // 3. Initialize app

const allowedOrigins = [
    "http://localhost:5173",
    "https://resume-analyzer-ashutoshnanda2006s-projects.vercel.app",
    "https://resume-analyzer-gamma-self.vercel.app"
];

app.use(cors({
    origin: function(origin, callback) {
        console.log("Incoming request from origin:", origin);
        if (!origin) {
            return callback(null, true);
        }
        // Allow any local environment or Vercel preview/production deployment
        const isAllowed = allowedOrigins.includes(origin) || origin.endsWith('.vercel.app');
        if (isAllowed) {
            callback(null, true);
        } else {
            console.warn(`Origin blocked by CORS: ${origin}`);
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth.routes");
const interviewRouter = require("./routes/interview.routes");

app.use("/api/auth", authRouter);
app.use("/api/interview", interviewRouter);

module.exports = app;

