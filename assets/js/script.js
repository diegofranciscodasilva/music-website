let mySong = document.getElementById("song")
let icon = document.getElementById("play_btn")

play_btn.onclick = function () {
    if (mySong.paused) {
        mySong.play()
        icon.src = "assets/images/pause.png"
        icon.style.opacity = "0.8"
    } else {
        mySong.pause()
        icon.src = "assets/images/play.png"
        icon.style.opacity = "1"
    }
}

if (window.innerWidth <= 768) {
    play_btn.addEventListener("touchstart", function () {
        this.style.transform = "scale(0.95)"
    }, false)

    play_btn.addEventListener("touchend", function () {
        this.style.transform = "scale(1)"
    }, false)
}

window.addEventListener("orientationchange", function () {
    setTimeout(function () {
        window.scrollTo(0, 0)
    }, 100)
})
