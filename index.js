// import express from "express";
// import { fileURLToPath } from "url";
// import { dirname } from "path";

// const app = express();
// const port = 3000;


// const __filename = fileURLToPath(import.meta.url);
// const __dirname = dirname(__filename);

// // Set view engine
// app.set("view engine", "ejs");

// // Middleware
// app.use(express.urlencoded({ extended: true })); // Parse form data
// app.use(express.static(__dirname + "/public"));  // Static files (CSS, images)

// // In-memory posts
// let posts = [];

// // Home route
// app.get("/", (req, res) => {
//   res.render("home.ejs", { posts: posts });
// });

// // Handle new post submission
// app.post("/post", (req, res) => {
//   console.log(req.body); // Debugging
//   const id = Date.now().toString(); // simple unique id
//   const { title, content } = req.body;
//   posts.push({ id,  title, content });
//   res.redirect("/");
// });

// // edit the post .it just redirects us to the 
// // show edit form for a specific post
// app.get("/edit/:id", (req, res) => {
//   const id = req.params.id;
//   const post = posts.find(p => p.id === id);
//   if (!post) return res.status(404).send("Post not found");
//   res.render("edit.ejs", { id, post });
// });

// // app.post("/update/:id", (req, res) => {
// //   console.log(req.body); // Debugging
// //   const id = Date.now().toString(); // simple unique id
// //   const { title, content } = req.body;
// //   const post = posts.find(p => p.id === id);
// //   if (post){
// //     post.title=title,
// //     post.content=content
// //   }
// //   res.render("home.ejs", { id, post });
// // }); 
// // app.post("/update/:id", (req, res) => {
// //   const id = req.params.id;
// //   const { title, content } = req.body;
// //   const post = posts.find(p => p.id === id);
// //   if (post) {
// //     post.title = title;
// //     post.content = content;
// //   }
// //   res.redirect("/");
// // });
// app.post("/update/:id", (req, res) => {
//   const id = req.params.id;
//   var update=true;
//   const { title, content } = req.body;
//   const post = posts.find(p => p.id === id);
//   if (post) {
//     post.title = title;
//     post.content = content;
//   }
//   res.redirect("/");
// });
// app.post("/delete/:id", (req, res) => {
//   posts = posts.filter(p => p.id !== req.params.id);
//   res.redirect("/");
// });
// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`);
// });
import express from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";

const app = express();
const port = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Set view engine
app.set("view engine", "ejs");

// Middleware
app.use(express.urlencoded({ extended: true })); // Parse form data
app.use(express.static(__dirname + "/public"));  // Static files (CSS, images)

// In-memory posts with comments
let posts = [];

// Home route
app.get("/", (req, res) => {
  res.render("home.ejs", { posts: posts });
});

// Handle new post submission
app.post("/post", (req, res) => {
  console.log(req.body); // Debugging
  const id = Date.now().toString(); // simple unique id
  const { title, content } = req.body;
  posts.push({ 
    id,  
    title, 
    content, 
    comments: [], // Initialize empty comments array
    createdAt: new Date()
  });
  res.redirect("/");
});

// Show edit form for a specific post
app.get("/edit/:id", (req, res) => {
  const id = req.params.id;
  const post = posts.find(p => p.id === id);
  if (!post) return res.status(404).send("Post not found");
  res.render("edit.ejs", { id, post });
});

// Update post
app.post("/update/:id", (req, res) => {
  const id = req.params.id;
  const { title, content } = req.body;
  const post = posts.find(p => p.id === id);
  if (post) {
    post.title = title;
    post.content = content;
    post.updatedAt = new Date();
  }
  res.redirect("/");
});

// Delete post
app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id !== req.params.id);
  res.redirect("/");
});

// Add comment to post
app.post("/comment/:id", (req, res) => {
  const postId = req.params.id;
  const { author, comment } = req.body;
  
  const post = posts.find(p => p.id === postId);
  if (post) {
    const commentId = Date.now().toString();
    post.comments.push({
      id: commentId,
      author: author || 'Anonymous',
      comment,
      createdAt: new Date()
    });
  }
  res.redirect("/");
});

// Delete comment
app.post("/delete-comment/:postId/:commentId", (req, res) => {
  const { postId, commentId } = req.params;
  const post = posts.find(p => p.id === postId);
  
  if (post) {
    post.comments = post.comments.filter(c => c.id !== commentId);
  }
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});