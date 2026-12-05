var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window"))

});

// document.querySelector("#play").addEventListener("click", function() {
// 	console.log("Play Video");
// });

const video = document.querySelector("#player1");
const slider = document.querySelector("#slider");
const volume = document.querySelector("#volume");
const mute = document.querySelector("#mute");

video.autoplay = false;
video.loop = false;

document.querySelector("#play").addEventListener("click", function () {
    video.play();
    volume.textContent = Math.round(video.volume * 100) + "%";});


document.querySelector("#pause").addEventListener("click", function () {
    video.pause();});


document.querySelector("#slower").addEventListener("click", function () {
    video.playbackRate = video.playbackRate * 0.9;
    console.log(video.playbackRate);});


document.querySelector("#faster").addEventListener("click", function () {
    video.playbackRate = video.playbackRate / 0.9;
    console.log(video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function () {
    if (video.currentTime + 10 > video.duration) {
        video.currentTime = 0;
    } else {
        video.currentTime = video.currentTime + 10;}

    console.log(video.currentTime);});

mute.addEventListener("click", function () {
    if (video.muted) {
        video.muted = false;
        mute.textContent = "Mute";
    } else {
        video.muted = true;
        mute.textContent = "Unmute";}});


slider.addEventListener("input", function () {
    video.volume = slider.value / 100;
    volume.textContent = slider.value + "%";});


document.querySelector("#vintage").addEventListener("click", function () {
    video.classList.add("oldSchool");});


document.querySelector("#orig").addEventListener("click", function () {
    video.classList.remove("oldSchool");});
