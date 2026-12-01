import express from "express"; //brings in express package downloaded by npm install express

const app = express(); // assigns package object to a const called app

app.use(express.static("public")); // allows app to access static files in public folder 

const port = 3000; 

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
