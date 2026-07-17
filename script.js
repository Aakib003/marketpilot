// Smooth button click

document.querySelector(".btn-primary").addEventListener("click", function(e){

    e.preventDefault();

    document.querySelector("#benefits").scrollIntoView({

        behavior:"smooth"

    });

});