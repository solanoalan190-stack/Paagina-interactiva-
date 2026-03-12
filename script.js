let imagen = document.getElementById("imagen");
let audio = document.getElementById("audio");

imagen.onclick = function(){

    if(audio.paused){
        audio.play();
    }else{
        audio.pause();
    }

}