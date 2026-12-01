let buttonElement = document.querySelector("#buttonElement");

//FRONT END REQUESTING DATA FROM SERVER MADE ON SERVER.JS

// anonymous function called by the button when its clicked on
buttonElement.addEventListener("click", async (e) => {
    // fetch is function that makes url requests (requesting test/Abby)
    //wait for server to be done
    let response = await fetch("/add/Abby/16");
    let data = await response.json();

    document.querySelector("#serverDataDiv").innerHTML = data.id;

}) ;