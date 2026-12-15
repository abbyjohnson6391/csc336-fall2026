//custom button component on click will 
//make a fetch call to our own serve endpoint /saveRoster

//SaveRoster creates and returns custom react button
//saveFunction actually makes the server request 
// bc react should NOT be aysnc

function SaveRoster({endpoint, data, func}) {
    async function saveFunction(){
        console.log("Roster being sent:", data);

        let response = await fetch(endpoint, {
        method: "POST",
        //tells server what kind of info is sent aka json
        headers: {
            "Content-Type": "application/json"
        },
        // fetch needs a json string not object 
        body: JSON.stringify(data)
    });

        let data = await response.json();


    // const result = await response.json();
    // console.log(result);

   
    //wait for save to finsih
    const result = await response.json();

    //call func so i can use it later
    //only fun function when save has finished so get best 
    // defender actually grabs most recent best def
    await func();


    }
  
    return (
        <button onClick={saveFunction}>
            Save Roster
        </button>
    );
}

export default SaveRoster;