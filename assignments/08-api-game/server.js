import express from "express"; 
import "dotenv/config";
import { MongoClient } from "mongodb";



const app = express();

// front end code by nature is public
// serving static files to client 
app.use(express.static("public"));

let client = new MongoClient(process.env.MONGODB_URI);
//server call to mongo's remote computers
await client.connect();

// ref to database and collection
// instantiate a mongo client, tell it to connect
let database = client.db("gameDB");
let scores = database.collection("scores");


// endpoint
app.get("/test/:id", (req, res) => {
    console.log("test" + req.params.id);

    let data = {test: "Abby from server"}; 
    res.json(data);

});

// endpoint to make call to server from button  
//dynamic endpoint
app.get("/add/:name/:score", async (req, res) => {
    let name = req.params.name;
    let score = req.params.score;

    console.log(`${name}: ${score}`); 

    // object to add to database
    //backend that adds an item to a database
    let document =  {
        name: name, 
        score: score

    }

    let result = await scores.insertOne(document); 
    res.json({id: result.insertedId});

}); 

app.listen(3000); 