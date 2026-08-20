const express = require('express'); // 1. Import Express
const cors = require('cors');       // 2. Import CORS

const app = express();              // 3. Initialize app (This is what was missing!)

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

// Your other middleware and routes go below this...

