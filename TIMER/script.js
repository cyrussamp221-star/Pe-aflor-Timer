let time = 60;
let timer = null;

function startTimer(){

    if(timer !== null) return;

    timer = setInterval(() => {

        if(time > 0){
            time--;
            document.getElementById("time").textContent = time;
        }
        else{
            document.getElementById("message").textContent = "Time's up!";
            clearInterval(timer);
            timer = null;
        }

    },1000);
}

function pauseTimer(){
    clearInterval(timer);
    timer = null;
}

function stopTimer(){
    clearInterval(timer);
    timer = null;

    time = 60;
    document.getElementById("time").textContent = time;
    document.getElementById("message").textContent = "";
}