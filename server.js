const express = require("express");
const app = express();
app.use(express.json()); 


const posts = [];
let nextId = 1; 

app.get("/", (req, res) => {
  res.send("Mini-Twitter server is working! Try GET /posts");
});


app.get("/posts", (req, res) => {
  res.json(posts);
});


app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);            
  const post = posts.find((p) => p.id === id); 
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post);
});


app.post("/posts", (req, res) => {
  const post = {
    id: nextId,
    name: req.body["name"],
    content: req.body["content"],
    comments: [],
  };
  nextId++;
  posts.push(post);
  console.log(`Added post: ${JSON.stringify(post)}`);
  res.status(201).json(post); 
});


app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  if (req.body["name"] !== undefined) {
    post.name = req.body["name"];
  }
  if (req.body["content"] !== undefined) {
    post.content = req.body["content"];
  }
  console.log(`Edited post: ${JSON.stringify(post)}`);
  res.json(post);
});


app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: "Post not found" });
  }
  posts.splice(index, 1); 
  console.log(`Deleted post ${id}`);
  res.status(204).end(); 
});


app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  res.json(post.comments);
});


app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);
  if (!post) {
    return res.status(404).json({ error: "Post not found" });
  }
  const comment = { comment: req.body["comment"] };
  post.comments.push(comment);
  console.log(`Added comment to post ${id}: ${JSON.stringify(comment)}`);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});