const allowedOrigins = [
    "http://localhost:5173",
    "https://resume-analyzer-ashutoshnanda2006s-projects.vercel.app"  // stable URL from Vercel dashboard
]

app.use(cors({
    origin: function(origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true)
        } else {
            callback(new Error("Not allowed by CORS"))
        }
    },
    credentials: true
}))
