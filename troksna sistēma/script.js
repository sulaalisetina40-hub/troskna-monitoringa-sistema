let noise = 45;

function updateSystem(){

    document.getElementById("db").innerHTML =
        noise + " dB";

    let status =
        document.getElementById("status");

    if(noise < 60){

        status.innerHTML = "KLUSS";
        status.style.color = "green";

    }
    else if(noise < 80){

        status.innerHTML = "SKAĻŠ";
        status.style.color = "orange";

    }
    else{

        status.innerHTML = "PĀRĀK SKAĻI";
        status.style.color = "red";

    }
}

function increaseNoise(){

    noise += 10;
    updateSystem();

}

function resetNoise(){

    noise = 45;
    updateSystem();

}

updateSystem();