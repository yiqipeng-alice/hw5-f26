var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window")

});

// document.querySelector("#play").addEventListener("click", function() {
// 	console.log("Play Video");
// });

var slider = document.querySelector("#slider");
const volume_Display = document.querySelector("#volume");
var mute1 = document.querySelector("#mute"); 

video = document.querySelector("#player1");
video.autoplay = false;


document.querySelector("#play").addEventListener("click", function() {video.play(); volume_Display.textContent = Math.round(video.volume * 100) + "%";});

document.querySelector("#pause").addEventListener("click", function () {video.pause();});

video.loop = false;

var vintage = document.querySelector("#vintage");
var faster = document.querySelector("#faster");

document.querySelector("#orig").addEventListener("click", function () {video.classList.remove("oldSchool");});

faster.addEventListener("click", function () {video.playbackRate /= 0.9;console.log(video.playbackRate);});

var slower = document.querySelector("#slower"); slower.addEventListener("click", function () {video.playbackRate *= 0.9;
console.log(video.playbackRate);});
vintage.addEventListener("click", function () {video.classList.add("oldSchool");});

mute1.addEventListener("click", function () {
video.muted = !video.muted; if (video.muted) {mute1.textContent = "Unmute";} 
else {mute1.textContent = "Mute";}});

var skip = document.querySelector("#skip");
skip.addEventListener("click", function () {if (video.currentTime + 10 > video.duration){video.currentTime = 0;} else {video.currentTime += 10;} console.log(video.currentTime);});

slider.addEventListener("input", function () {video.volume = slider.value / 100; volume_Display.textContent = slider.value + "%";});



