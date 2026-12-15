import express from "express"; 
import "dotenv/config";
import { MongoClient } from "mongodb";



const app = express();

// front end code by nature is public
// serving static files to client 
app.use(express.static("public"));

//json -> object
app.use(express.json());


let client = new MongoClient(process.env.MONGODB_URI);
//server call to mongo's remote computers
await client.connect();

// ref to database and collection
// instantiate a mongo client, tell it to connect
let database = client.db("gameDB");

//saves card info to mongo
let cards = database.collection("cards");

//saves best streaks to mongo
let scores = database.collection("scores");



// endpoint to shuffle a new deck 
// must be async function for fetch

// ONLY SERVER TALKS TO OUTSIDE API DIRECTLY
app.get("/shuffleDeck", async (req, res) => {

    // use fetch to connect to request an outside API
    let response = await fetch("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1");
    
    let data = await response.json();

    let deck_id = data.deck_id;

    console.log("DECK ID" + deck_id);

    res.json("DECK ID" + deck_id);

});

// endpoint to make call to server from button  
//dynamic endpoint
app.get("/DrawCard", async (req, res) => {
    //api reccomended using new to create a shuffled deck and draw cards from that deck in the same request
    let card_response = await fetch ("https://deckofcardsapi.com/api/deck/new/draw/?count=1");

    let card_data = await card_response.json(); 

    console.log(card_data);

    // because response card_data -> cards is an array where such information is in first element 
    let image = card_data.cards[0].image;
    let value = card_data.cards[0].value;
    let suit = card_data.cards[0].suit;


    // can only send one response to client per request

    res.json({
        // id: result.insertedId, // display id given by mongo
        //displays card info
        image: image,
        value: value,
        suit: suit, 
        remaining: card_data.remaining
    });
}); 

app.post("/gameOver", async (req, res) => {

    console.log("POST Request Called"); 

    // create document to insert into MongoDB
    // let document = {
    // card_image: image,
    // card_value: value,
    // card_suit: suit
    // };

    let all_streaks = req.body.all_streaks;

    //now find best streak 
    let best_streak = Math.max(...all_streaks);

    // store best streak in object called document 
    let document = {
        best_streak: best_streak
    };

    // insertOne waits for Atlas to save the document
    let result = await scores.insertOne(document);

    res.json({
        best_streak: best_streak,
        // provides id under which this result from this game is saved
        id: result.insertedId
    });



}); 

app.get("/bestStreaks", async (req, res) => {
        console.log("best guessing streak requested"); 

        //retrieve top 3 scores from mongoDB
        let all_streaks_copy = await scores.find()
            .sort({ best_streak: -1 })
            .limit(3)
            .toArray();


        // make json object
        res.json({
            top_streaks: all_streaks_copy
        }); 
        
}); 

app.listen(3000); 