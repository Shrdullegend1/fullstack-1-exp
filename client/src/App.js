import "./App.css";
import { useState, useEffect } from "react";

function App() {
  const [post, setPost] = useState("");
  const [platform, setPlatform] = useState("Twitter");
  const [image, setImage] = useState(null);
  const [published, setPublished] = useState(false);
  const [posts, setPosts] = useState([]);

  const limits = {
    Twitter: 280,
    Instagram: 2200,
    LinkedIn: 3000,
    Facebook: 63206,
  };

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const response = await fetch("http://localhost:5000/posts");
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleImage = (e) => {
    if (e.target.files.length > 0) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const publishPost = async () => {
    if (post.trim() === "") {
      alert("Please write a post first!");
      return;
    }

    if (post.length > limits[platform]) {
      alert("Character limit exceeded!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          platform,
          post,
          image,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);

        setPublished(true);

        setPost("");
        setImage(null);

        loadPosts();

        setTimeout(() => {
          setPublished(false);
        }, 3000);
      } else {
        alert(data.message);
      }
    } catch (err) {
      alert("Backend is not running!");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>🌐 Social Media Post Composer</h1>

        <p className="subtitle">
          Create one post for multiple social media platforms.
        </p>

        <h3>Select Platform</h3>

        <div className="platforms">
          <button
            className={platform === "Twitter" ? "active" : ""}
            onClick={() => setPlatform("Twitter")}
          >
            🐦 Twitter
          </button>

          <button
            className={platform === "Instagram" ? "active" : ""}
            onClick={() => setPlatform("Instagram")}
          >
            📷 Instagram
          </button>

          <button
            className={platform === "LinkedIn" ? "active" : ""}
            onClick={() => setPlatform("LinkedIn")}
          >
            💼 LinkedIn
          </button>

          <button
            className={platform === "Facebook" ? "active" : ""}
            onClick={() => setPlatform("Facebook")}
          >
            📘 Facebook
          </button>
        </div>

        <textarea
          placeholder="What's on your mind today?"
          value={post}
          onChange={(e) => setPost(e.target.value)}
        />

        <p
          className="count"
          style={{
            color:
              post.length > limits[platform] ? "red" : "green",
          }}
        >
          Characters : {post.length} / {limits[platform]}
        </p>

        {post.length > limits[platform] && (
          <p className="error">
            ❌ Character Limit Exceeded
          </p>
        )}

        <h3>📷 Upload Image</h3>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        {image && (
          <div className="preview">
            <h3>Image Preview</h3>

            <img src={image} alt="preview" />
          </div>
        )}

        <button
          className="publish"
          onClick={publishPost}
        >
          Publish Post
        </button>

        {published && (
          <div className="success">
            ✅ Post Published Successfully!
          </div>
        )}

        <hr style={{ margin: "30px 0" }} />

        <h2>Published Posts</h2>

        {posts.length === 0 ? (
          <p>No Posts Published Yet.</p>
        ) : (
          posts.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid #ddd",
                padding: "15px",
                borderRadius: "10px",
                marginTop: "15px",
              }}
            >
              <h3>{item.platform}</h3>

              <p>{item.post}</p>

              {item.image && (
                <img
                  src={item.image}
                  alt="Post"
                  style={{
                    width: "100%",
                    marginTop: "10px",
                    borderRadius: "10px",
                  }}
                />
              )}

              <small>{item.createdAt}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;