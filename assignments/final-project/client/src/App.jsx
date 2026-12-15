//MAIN IMPORTS
import { useState, useEffect } from 'react'
// lets you store information in your component and 
// update the webpage when that information changes
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

 //CHART JS IMPORTS
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);
 
import { Doughnut } from "react-chartjs-2";
//<Doughnut data={...} />


//IMPORT CUSTOM COMPONENTS 
import ListPlayer from './customComponent1.jsx';
import PlayerChart from "./chart.jsx"
import SaveRoster from './customComponent2'
import getBestDefenders from './customComponent3.jsx'
import GetBestDefenders from './customComponent3.jsx'
import SpiritPie from './pie.jsx'

function App() {

  //to display player count at top
  const [playerCount, setPlayerCount] = useState(0);
  const [playerName, setPlayerName] = useState("");

  // # of points a player has
  const [points, setPoints] = useState(0);
  // # of blocks a player has
  const [blocks, setBlocks] = useState(0);
    // how much spirit a player has
  const [spirit, setSpirit] = useState(0);



  // top level: an array
  const [playerStats, setPlayerStats] = useState([])

  // react doesn't update immediately 
  useEffect(() => {
    console.log("Updated player array:", playerStats);
}, [playerStats]);

  //not being used right now?
  function addPlayer(){
    setPlayerCount(playerCount + 1);
  }

  //ASYNC FUNCTION TO SUBMIT STATS
  async function setNewPlayerStats(e){
      
       e.preventDefault(); //so doesnt refresh the page func finishes

    //asks server for the response which is the stats object of a new player

    //let response = await fetch("/setStats")

    let response = await fetch("/setStats", {
      method: "POST",
      headers: {
        "Content-Type": "application/json" //type json
      },
      //format of the object saved to mongo
      body: JSON.stringify({ //make json object into string type dict
        playerName: playerName,
        points: Number(points), //need number
        blocks: Number(blocks),
        spirit: Math.max(0, Math.min(10, Number(spirit))) //sets range 0-10
      })
    });

    let data = await response.json()
    
    //access most recent of playerStats (recentPlayers)
    setPlayerStats(recentPlayers => {
      //assigns the data added to array to newPlayer
      let newPlayer = [...recentPlayers, data];
      console.log("UPDATED PLAYER ARRAY:", newPlayer);
      return newPlayer;
});; // user setter function to access and update array 
    // playerStats.append(data); 

    //every time a new player added player count adds
    setPlayerCount(playerCount + 1);

  
    // empty
    setPlayerName("");
    setPoints("");
    setBlocks("");
    setSpirit("");
    
  
  }

//var and setter for getting best defender
const [bestDefender, setBestDefender] = useState("");


//the fetch call runs when component renders
useEffect(() => {

    async function getBestDefenders() {

        let response = await fetch("http://localhost:3000/getBestDefender");

        let data = await response.json();
        console.log(data);

        //call setter to keep var dynamic
        //bestDefender becomes name attribute of data object
        setBestDefender(data.name);
    }


    //actually calls function
    getBestDefenders();

}, []);


//clear list when roster is saved
function clearRoster() {
    console.log("Clearing roster!");

    //must use setter func to access playerStats
    setPlayerStats([]);

    console.log("roster cleared!");

}

  // EACH USE STATE NEEDS ITS OWN SETTER FUNCTION

  //const [playerPoints, makePlayerStats] = useState(0);
  //const [playerBlocks, makePlayerStats] = useState(0);
  //const [playerSpirit, makePlayerStats] = useState(0);

  //here: what to do with them
  return (

     <div id="players" className="container">


          <div id = "divToDisplayPlayers">
            <div>
                <h1> American University Dirty Ladies: {playerCount}</h1>
                <h2>
              Players:
            </h2>

            </div>
                
            <form id = "enterNewPlayerStats">

          <input id="enterNewPlayerInput" 
            type= "text" 
            placeholder='Enter new player here'
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)} 
            required //when changes; resets playerName
          />

          <input id = "enterNewPlayerPoints" 
            placeholder = "Enter # of points" 
            type="number"
            onChange={(e) => setPoints(e.target.value)} //points from const targets the value from this input
            required />
          <input id = "enterNewPlayerBlocks" 
            placeholder = "Enter # of blocks" 
            type="number"
            onChange={(e) => setBlocks(e.target.value)} //blocks from const targets the value from this input
            required />
          <input id = "enterNewPlayerSpirit" 
            placeholder = "Rate spirit 1-10" 
            type="number"
            onChange={(e) => setSpirit(e.target.value)} //spirit from const targets the value from this input
            required />

          <button id = "addNewPlayerButton" onClick={(e) => setNewPlayerStats(e)}>Submit</button>


          </form>
          
            <ListPlayer array={playerStats}/> 

            <div id = "divWithButtons">
              
              <h3>Click Below to Save the Current Roster</h3>
              <SaveRoster endpoint="http://localhost:3000/saveRoster" data={playerStats} func={clearRoster}/>

               <h3>Click below to find AUDL's Best Defender!</h3>

              
                <GetBestDefenders func={getBestDefenders}/>
                <p> The best defender on AUDL right now is: {bestDefender}</p>
             
            </div>

            
            

          </div>

          <div id = "divWhereButtonToSaveRoster">
            
             <div>
              <img src="http://localhost:3000/images.jpeg" alt="Description" />
              </div>
            <PlayerChart playerStats={playerStats} />
            <SpiritPie playerStats={playerStats} />
          </div>
    </div>

      
  );
}
// main.jsx imports App, so we have to export it.
export default App
