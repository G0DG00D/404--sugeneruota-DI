import express from "express";
import cors from "cors";
import dotenv from "dotenv";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
// Filmam Informacija galima pridet daugiau jei noris
const films = [
  {
    id: 1,
    title: "Name",
    description: "Lorem ipsum dolor sit amet.",
    origin: "Japanese",
    score: 3.6,
    is_featured: true,
    created_at: "2003",
  },
  {
    id: 2,
    title: "Name 2",
    description: "Lorem ipsum collection item.",
    origin: "American",
    score: 5.0,
    is_featured: false,
    created_at: "2008",
  },


    {
    id: 3,
    title: "Name 2",
    description: "Lorem ipsum collection item.",
    origin: "American",
    score: 5.0,
    is_featured: false,
    created_at: "2008",
  },

    {
    id: 4,
    title: "Name 2",
    description: "Lorem ipsum collection item.",
    origin: "American",
    score: 5.0,
    is_featured: false,
    created_at: "2008",
  },

    {
    id: 5,
    title: "Name 2",
    description: "Lorem ipsum collection item.",
    origin: "American",
    score: 5.0,
    is_featured: false,
    created_at: "2008",
  },
];

app.get("/api/films/featured", (req, res) => {
  const featured = films.find((f) => f.is_featured) || null;
  res.json(featured);
});

app.get("/api/films", (req, res) => {
  const { origin, q, sort } = req.query;
  let result = [...films];

  if (origin && origin !== "All") {
    result = result.filter(
      (f) => f.origin.toLowerCase() === origin.toLowerCase()
    );
  }

  if (q) {
    const term = q.toLowerCase();
    result = result.filter(
      (f) =>
        f.title.toLowerCase().includes(term) ||
        f.description.toLowerCase().includes(term)
    );
  }

  if (sort === "newest") {
    result.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
  }

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});