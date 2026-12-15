import 'dotenv/config';

import { MongoClient } from "mongodb";

import express from "express";

import cors from 'cors';

import path from "path";
import { fileURLToPath } from "url";

//express object
const app = express();

// public is where Vite puts the built React app (see client/vite.config.js).
app.use(express.static("public"));

//so server can communicate 
app.use(cors());
app.use(express.json()); //middleware function to parse json so express can read read JSON request bodies


//mongo object
let client = new MongoClient(process.env.MONGODB_URI);

//server call to mongo's remote computers
await client.connect();


//server endpoint to set player stats
app.post("/setStats", (req, res) => {

    console.log("received"); //safety check

    const { playerName, points, blocks, spirit } = req.body; //gather react info

    // dictionary object for each new player
    const newPlayer = {
      name: playerName,
      points: points,
      blocks: blocks,
      spirit: spirit,
    };

    console.log(newPlayer);

    //response is the new player with all the attributes
    res.json(newPlayer);

});

//main mongo database which hosts collections
let database = client.db("statsDB");

//mongo collection called points
let players = database.collection("players");

    //server call posts info to mongo
app.post("/saveRoster", async (req, res) => {
    console.log("saving roster"); 
    //request is saved under var player_roster
    let player_roster = req.body;
    //save to mongo collection players
    //wrap array into single object; inserts new roster object into players collection
    await players.insertOne({
        roster: player_roster
});

    //response lets us know the endpoint worked
    res.json({
        message: "Roster successfully saved!"
    });

    
}); 

//get cal to grab player with most blocks for best defender 
app.get("/getBestDefender", async(req,res) =>{

    console.log("retrieving best defender on dl"); 

    //this time grab instead of save from mongo
    
    //Let result = await players.findOne();

    //finds most recent document
    //toArray returns an array of objects

    //finds most recent saved roster and converts to array
    let result = await players.find().sort({_id: -1}).limit(1).toArray();

    //finds blocks values of all players 
    if (result.length >0) {
        let allPlayerBlocks = result[0].roster.map(x => x.blocks);


        //finds most blocks
        //takes array and does math on each element 
        let mostBlocks = Math.max(...allPlayerBlocks); 


        //finds player with the corresponding value of the most blocks
        let bestDefender = result[0].roster.find(x => x.blocks === mostBlocks);
        console.log("best defender:", bestDefender);


    //response object contains name and blocks of best defnder
    res.json({
        name: bestDefender.name,
        blocks: bestDefender.blocks
    });

    console.log("finished api call for best def");
}});

const port = 3000;

app.listen(port, () => {
    //safery check that port starts 
    console.log(`Server listening on port ${port}`);
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../client/dist")));

app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
});