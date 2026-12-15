import { Bar } from 'react-chartjs-2';

import {Chart as ChartJS,CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend
} from 'chart.js';

//now register those chart components 
ChartJS.register(CategoryScale,LinearScale,BarElement,Title,Tooltip,Legend);

function PlayerChart(props){

  //actual data constant of chart
  const config = {
    //each added player will have own bar for points
    labels: props.playerStats.map(player => player.name),
    datasets: [
      {
        label: 'Points',
        //actual bar value correpsonds to how many points a player has 
        data: props.playerStats.map(player => Number(player.points)),
        backgroundColor: props.playerStats.map(player =>
          Number(player.spirit) === 0 ? 'red' :
           Number(player.spirit) === 1 ? 'orange' :
          Number(player.spirit) === 2 ? 'yellow' :
          Number(player.spirit) === 3 ? 'green' :
       Number(player.spirit)=== 4 ? 'blue' :
        Number(player.spirit) === 5? 'purple' :
     Number(player.spirit) === 6? 'indigo' :
        Number(player.spirit) === 7? 'pink' :
        Number(player.spirit) === 8? 'silver' :
     Number(player.spirit)=== 9? 'gold' :
         Number(player.spirit) === 10? 'black' :


    'white'
),
        borderColor: ("black"), 
        borderWidth: 1,
      }
    ],
    
  };
  //display constant of chart
  const options = {
    responsive: true,
    plugins: {
      legend: {
      position: 'bottom' 
    },
    title: {
      display: true,
      text: 'Points Scored Per Player (color coded by spirit)',
         color: "black",
      //i wanted title to be bigger 
      font: {
          size: 20,
          weight: "bold",
          family: "Trebuchet MS",
        },

    }
  }
}



    return <Bar data={config} options = {options} />; 
    //actually returns an 'html' element
    //custom element is: Bar

}


export default PlayerChart; 