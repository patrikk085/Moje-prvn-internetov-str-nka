function pozdrav() {

    alert("Díky za kliknutí!");

}


function otevriMenu() {

    let menu = document.getElementById("menu");

    if (menu.style.display === "block") {

        menu.style.display = "none";

    } else {

        menu.style.display = "block";

    }

}