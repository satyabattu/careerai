import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Mock Job Database
  const jobs = [
    {
      id: "1",
      title: "Senior Machine Learning Engineer",
      company: "DeepMind India",
      location: "Bengaluru, India",
      description: "We are looking for an experienced ML Engineer to build scalable production models. Requirements: Python, PyTorch, Docker, Kubernetes, Cloud Deployment.",
      type: "Full-time",
      salary: "₹35L - ₹50L",
      postedAt: "2 days ago"
    },
    {
      id: "2",
      title: "Frontend Developer (React)",
      company: "Zomato",
      location: "Gurugram, India",
      description: "Join our core web team. Must be proficient in React, Tailwind CSS, and Framer Motion. Experience with performance optimization is a plus.",
      type: "Full-time",
      salary: "₹18L - ₹25L",
      postedAt: "1 day ago"
    },
    {
      id: "3",
      title: "Data Scientist",
      company: "Razorpay",
      location: "Remote, India",
      description: "Analyze transaction data to detect fraud. Skills: SQL, Python, Pandas, Scikit-learn, Statistical Modeling.",
      type: "Full-time",
      salary: "₹22L - ₹30L",
      postedAt: "3 days ago"
    },
    {
      id: "4",
      title: "DevOps Engineer",
      company: "Swiggy",
      location: "Bengaluru, India",
      description: "Manage our cloud infrastructure. Skills: AWS, Terraform, Jenkins, Docker, Bash scripting.",
      type: "Full-time",
      salary: "₹20L - ₹35L",
      postedAt: "5 days ago"
    },
    {
      id: "5",
      title: "Urgent: Data Entry Specialist",
      company: "Global Solutions Inc",
      location: "Remote",
      description: "Easy work from home. Earn ₹5000 per day. No experience needed. Just pay ₹500 for registration fee to start. High returns guaranteed.",
      type: "Part-time",
      salary: "₹1.5L/month",
      postedAt: "Just now"
    },
    {
      id: "6",
      title: "Cloud Architect",
      company: "Google Cloud India",
      location: "Hyderabad, India",
      description: "Design large-scale cloud solutions. Requirements: AWS/GCP/Azure, Terraform, Kubernetes, Microservices, System Design.",
      type: "Full-time",
      salary: "₹45L - ₹70L",
      postedAt: "4 hours ago"
    },
    {
      id: "7",
      title: "Product Designer",
      company: "Swiggy",
      location: "Bengaluru, India",
      description: "Create beautiful user experiences. Skills: Figma, Prototyping, User Research, Design Systems, HTML/CSS.",
      type: "Full-time",
      salary: "₹20L - ₹35L",
      postedAt: "12 hours ago"
    }
  ];

  app.get("/api/jobs", (req, res) => {
    res.json(jobs);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
