import express from "express"; //brings in express package downloaded by npm install express

const app = express(); // assigns package object to a const called app

app.use(express.static("public")); // allows app to access static files in public folder 

const port = process.env.PORT || 3000; //render apparently picks the port, but if undefined then port set to 3000

app.listen(port, () => {
    console.log(`server liver on port ${port}`);
}); // binds app to to the port set above and initiates a server from that port that waits for requests
    // if request: then prints the console.log