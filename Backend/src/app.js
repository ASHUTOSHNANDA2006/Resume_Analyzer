const express = require('express'); // 1. Import Express
const cors = require('cors');       // 2. Import CORS
const cookieParser = require('cookie-parser');

const app = express();              // 3. Initialize app

const allowedOrigins = [
    "http://localhost:5173",
    "https://resume-analyzer-ashutoshnanda2006s-projects.vercel.app"  // stable URL from Vercel dashboard
];

app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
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

