// so that I can count guessing streaks
let currentCardValue = null;
let previousCardValue = null;
all_streaks = []; //initialize empty array to store all streaks so I can then find best one to save to mongo
let streak = 0; 

//quantify all card values so I can compare them for guesses 
let card_values = {
    "ACE": 14,
    "KING": 13,
    "QUEEN": 12,
    "JACK": 11,
    "10": 10,
    "9": 9,
    "8": 8,
    "7": 7,
    "6": 6,
    "5": 5, 
    "4": 4, 
    "3": 3, 
    "2": 2,
    "1": 1
}; 


//FRONT END REQUESTING DATA FROM SERVER MADE ON SERVER.JS
let shuffleButton = document.querySelector("#shuffleButton");

// anonymous function called by the button when its clicked on
shuffleButton.addEventListener("click", async (e) => {
   
    // fetch is function that makes url requests (requesting test/Abby)
    //wait for server to be done
    console.log("shuffled"); 
    let response = await fetch("/shuffleDeck");
    let data = await response.json();

    //so that draw can you the deck just shuffled 
    deck_id = data.deck_id;
});

let drawButtonHigh = document.querySelector("#drawButtonHigh");

drawButtonHigh.addEventListener("click", async (e) => {
    let response = await fetch("/DrawCard");
    let data = await response.json();

    //will be null for first draw
    previousCardValue = currentCardValue;

    //stores currently draw card from my json response object 
    currentCardValue = data.value;

    console.log(data);

    // // access remaining from json object made by my server
    // console.log(data.remaining); 


    // after receiving response from server, display card in the browser
    // data.image because my server sends the image directly in the response object 
    document.querySelector("#cardImage").src = data.image

    streak = streak; 

    if (currentCardValue > previousCardValue) {
        streak += 1; 
        console.log("your streak is:" + streak); 

    } else {
        all_streaks.push(streak); //store now lost streak before its set to 0
        streak = 0; 
        console.log("streak lost :(");
        console.log("steak history:" + all_streaks);
    }; 


});

let drawButtonLow = document.querySelector("#drawButtonLow");

drawButtonLow.addEventListener("click", async (e) => {
    let response = await fetch("/DrawCard");
    let data = await response.json();

     previousCardValue = currentCardValue;
    
    //stores currently draw card from my json response object 
    currentCardValue = data.value;

    console.log(data);

    // // access remaining from json object made by my server
    // console.log(data.remaining); 

    // after receiving response from server, display card in the browser
    // data.image because my server sends the image directly in the response object 
    document.querySelector("#cardImage").src = data.image

     if (currentCardValue < previousCardValue) {
        streak += 1; 
        console.log("your streak is:" + streak); 

    } else {
        all_streaks.push(streak); //store now lost streak before its set to 0
        streak = 0; 
        console.log("streak lost :("); 
        console.log("steak history:" + all_streaks);

    }; 
});

let gameOverButton = document.querySelector("#gameOverButton");

// button that calls a post route to save game info to mongo 
gameOverButton.addEventListener("click", async (e) => {

    all_streaks.push(streak);


    // POST instead of get method 
    let response = await fetch("/gameOver", {
        method: "POST",
        //tells server what kind of info is sent aka json
        headers: {
            "Content-Type": "application/json"
        },

        // fetch needs a json string not object 
        body: JSON.stringify({
            all_streaks: all_streaks
        })
    });

    let data = await response.json();

    console.log("game over data:" + JSON.stringify(data));

    // //clear  streak history 
    // all_streaks = []

});

let getbestStreaks = document.querySelector("#getBestStreaks");

getbestStreaks.addEventListener("click", async (e) => {

    //request from our server endpoint bestStreaks
    let response = await fetch("/bestStreaks");

    let data = await response.json();

    //display to user on web browser 
    document.querySelector("#bestStreaks").innerHTML = JSON.stringify(data.top_streaks);

});



