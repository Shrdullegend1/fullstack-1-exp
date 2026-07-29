const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Temporary storage (for demo)
let posts = [];

// Home Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Social Media Post Composer Backend Running"
  });
});

// Publish Post
app.post("/publish", (req, res) => {
  const { platform, post, image } = req.body;

  const limits = {
    Twitter: 280,
    Instagram: 2200,
    LinkedIn: 3000,
    Facebook: 63206,
  };

  if (!platform || !post) {
    return res.status(400).json({
      success: false,
      message: "Platform and Post are required."
    });
  }

  if (post.length > limits[platform]) {
    return res.status(400).json({
      success: false,
      message: "Character limit exceeded."
    });
  }

  const newPost = {
    id: posts.length + 1,
    platform,
    post,
    image: image || "",
    createdAt: new Date().toLocaleString()
  };

  posts.push(newPost);

  res.json({
    success: true,
    message: "✅ Post Published Successfully!",
    data: newPost
  });
});

// Get All Posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// Delete Post
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);

  posts = posts.filter(post => post.id !== id);

  res.json({
    success: true,
    message: "🗑️ Post Deleted"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});