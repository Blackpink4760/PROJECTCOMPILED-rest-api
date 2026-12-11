
const express = require("express");

const movieRoutes = require("./routes/movieRoutes");
const actorRoutes = require("./routes/actorRoutes");
const directorRoutes = require("./routes/directorRoutes");
const genreRoutes = require("./routes/genreRoutes");
const movieActorRoutes = require("./routes/movieActorRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const idCounterRoutes = require("./routes/idCounterRoutes");

const app = express();

// Allow requests from the React frontend
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5173");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Expose-Headers", "X-Total-Count");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
});

app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Movie REST API is running!"
    });
});

// API ROUTES
app.use("/api/movies", movieRoutes);
app.get("/test-api", (req, res) => {
    res.json({ message: "API routes are working!" });
});
app.use("/api/actors", actorRoutes);
app.use("/api/directors", directorRoutes);
app.use("/api/genres", genreRoutes);
app.use("/api/movieActors", movieActorRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/idCounters", idCounterRoutes);

// SERVER PORT
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
