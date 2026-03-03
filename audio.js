const audio = document.getElementById('audio');
const playbtn = document.getElementById("playBtn");
const muteBtn = document.getElementById("muteBtn");
const progress = document.getElementById("progress");
const timeEl = document.getElementById("time")
const volume = document.getElementById("voluem");
const speed = document.getElementById("speed");
const back10 = document.getElementById("back10");
const fwd10 = document.getElementById("fwd10");
const fsBtn = document.getElementById("fsBtn");



function playUi(){
    if(audio.paused){
        playbtn.textContent ="▶ play"
        playbtn.classList.add("primary")
    }else{
        playbtn.textContent ="⏸ paused"
        playbtn.classList.remove("primary")
    }
}

function setmuteUi(){
    let muted = audio.muted || audio.volume === 0
    muteBtn.textContent = muted ? "🔇":"🔊"
   
}

function mute(){
    audio.muted = !audio.muted;
    setmuteUi()
}
function toggleplay(){
    if(audio.paused) audio.play ();
    else audio.pause();
    playUi()
}

// here we need put 0 if houres or sec or min under 10 
function padNumberWithZero(number){
    return number < 10 ? `0${number}` :number;
}



//  بحاول اتفادي برده انه مش finite عشان مينفعش
function formtTime(timeInSecond){
    // if it number and not finite 
    if(isNaN (timeInSecond) || !isFinite(timeInSecond)) return "00:00"
    // عشان القيمه تبقي للاقل لانهي لو راحت للاعلي ممكن الوقت يكون اكتر من وقت الفديو اصلا
    timeInSecond = Math.floor(timeInSecond)
    let seconds = timeInSecond % 60;
    // احول ل دقايق
    let minutes = Math.floor(timeInSecond / 60 ) %60
    let hours = Math.floor(timeInSecond / 3600 )

    if(hours > 0){
        return `${padNumberWithZero(hours)}:${padNumberWithZero(minutes)}:${padNumberWithZero(seconds)}`;
    }
    return `${padNumberWithZero(minutes)}:${padNumberWithZero(seconds)}`
}


function updateTimeAndProgress(){
    //  why or 0 to to avoid the NAN value  when we start website 
    let audioDuration = audio.duration ||0
    let currentTime = audio.currentTime || 0

    timeEl.textContent=`${formtTime(currentTime)} / ${formtTime(audioDuration)}`

    if(audioDuration > 0 && document.activeElement !== progress){
        progress.max = audioDuration
        progress.value = currentTime
    }
}



// change progress
function seekFromProgress(){
    // check the time 
    let audioDuration = audio.duration || 0
    // اشوف في وقت ولا لا
    if(audioDuration <= 0) return;
// عشان ال progress بترجع str واحنا عايزينها رقم
    audio.currentTime = +progress.value
}


// volume
function setVolumeFormSlider(){
    audio.muted = false
// string + to number
    audio.volume = +volume.value 
    setmuteUi() 
}

//speed
function setSpeed(){
    // to get value from html number
    audio.playbackRate = +speed.value
}

// jump 10 sec or back 10 sec

function jump(seconds){
    let newTime = audio.currentTime + seconds;
// ولو الوقت اقل من الصفر رجعه للصفر 
    if(newTime < 0) newTime = 0;
    // if here audio duration , 
    if(audio.duration && isFinite(audio.duration) && newTime > audio.duration ){
        newTime = audio.duration
    }

    audio.currentTime = newTime


}
// without () to not run one when run page frist one 
playbtn.addEventListener("click" , toggleplay)
muteBtn.addEventListener("click" , mute)
// ميزه ال Addevent انك تعرف تعمل علي ال element type اكتر من مره باختلاف 
audio.addEventListener('loadedmetadata' , updateTimeAndProgress)
audio.addEventListener("timeupdate" , updateTimeAndProgress)
// diff input and change / change when you finsh change but input dureng change
progress.addEventListener('input' , seekFromProgress)
// volume 
volume.addEventListener('input' , setVolumeFormSlider)
// speed
speed.addEventListener("change" , setSpeed)


back10.addEventListener('click' , function(){
    jump(-10)
})
fwd10.addEventListener('click' , function(){
    jump(10)
})

// اما الصوت يخلص يرجع زاز play تاني and progress range 
audio.addEventListener("ended", function () {
    audio.currentTime = 0
    progress.value = 0
    playUi();               
});