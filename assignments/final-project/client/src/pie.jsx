import { Pie } from 'react-chartjs-2' //grabbing pie instead of bar 

import {Chart as ChartJS, ArcElement, Title,Tooltip,Legend
} from 'chart.js';

//now register those chart components 
ChartJS.register(ArcElement,Title,Tooltip,Legend);

function SpiritPie(props){

  //actual data constant of chart
  const config = {
    //each added player will have own pie slice for spirit
    labels: props.playerStats.map(player => player.name),
    datasets: [
      {
        label: 'Spirit',
        //actual bar value correpsonds to how many points a player has 
        data: props.playerStats.map(player => Number(player.spirit)),
        backgroundColor: props.playerStats.map((player) =>{

             if (Number(player.spirit) >= 5) {
                return "green";
            } else {
                return "red";}

        }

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
      legend: {display: true, //not hide
        position: 'right',  
        align: 'center',   
        labels: {
          color: '#333333',
          font: {
            size: 14,
            family: 'Trebuchet MS',
          },
          padding: 20,
          usePointStyle: true, 
        },
      },
    
    title: {
      display: true,
      text: 'Spirit is so important in ultimate!',
       color: "black",
      //i wanted title to be bigger 
      font: {
          size: 20,
          weight: "bold",
         
          family: "Trebuchet MS",
        },

    }, subtitle:{
        display: true, 
        text: "Red for spirit below 5 and green for above 5!",
        font: {
            size: 14,
            family: 'Trebuchet MS',
    },
},
  },
}


    return <Pie data={config} options = {options} />; 
    //actually returns an 'html' element
    //custom element is: Bar

}


export default SpiritPie; 