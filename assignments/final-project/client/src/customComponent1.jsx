//returns an unordered list that maps through props
//props has two parameters: player, index
//for each: makes a list item with index as key 
// and displays name attribute of player
function ListPlayer(props) {
    return (
        <ul>
            {props.array.map((player, index) => {
                return (
                    <li key={index}>{player.name}</li>);
            })}
        </ul>
    );
}

export default ListPlayer;
