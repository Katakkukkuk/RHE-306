if (window.parent !== window) {
    // กรณีเปิดผ่านหน้าหลัก index.html -> ใช้ตัวเล่นเพลงกลาง (เล่นต่อเนื่อง 100% ไม่มีสะดุด)
    var localMusic = document.getElementById("bg-music");
    var localMusicBtn = document.getElementById("music-toggle");
    if (localMusic) localMusic.remove(); // ลบตัวเล่นเพลงซ้ำซ้อนในหน้าย่อยออก
    if (localMusicBtn) localMusicBtn.style.display = "none";

    window.bgMusic = {
        play: function () {
            if (window.parent.playGlobalMusic) {
                window.parent.playGlobalMusic();
            }
        }
    };
} else {
    // กรณีเผลอกดเปิดไฟล์ nazi.html หรือ story.html ตรงๆ -> ให้จำวินาทีเพลงข้ามหน้าอัตโนมัติ
    var bgMusic = document.getElementById("bg-music");
    var musicBtn = document.getElementById("music-toggle");

    if (bgMusic && musicBtn) {
        bgMusic.volume = 0.3;
        var isMusicPlaying = sessionStorage.getItem("musicPlaying") === "true";
        var savedTime = parseFloat(sessionStorage.getItem("musicTime")) || 0;
        bgMusic.currentTime = savedTime;

        if (isMusicPlaying) {
            bgMusic.play().then(() => {
                musicBtn.innerHTML = "Music: ON";
            }).catch(() => {
                musicBtn.innerHTML = "Music: OFF";
                document.addEventListener("click", function resumeMusic() {
                    if (sessionStorage.getItem("musicPlaying") === "true") {
                        bgMusic.play();
                        musicBtn.innerHTML = "Music: ON";
                    }
                }, { once: true });
            });
        }

        setInterval(function () {
            if (!bgMusic.paused) {
                sessionStorage.setItem("musicTime", bgMusic.currentTime);
            }
        }, 300);

        window.addEventListener("beforeunload", function () {
            sessionStorage.setItem("musicTime", bgMusic.currentTime);
            sessionStorage.setItem("musicPlaying", !bgMusic.paused);
        });
    }

    window.toggleMusic = function () {
        if (bgMusic.paused) {
            bgMusic.play();
            musicBtn.innerHTML = "Music: ON";
            sessionStorage.setItem("musicPlaying", "true");
        } else {
            bgMusic.pause();
            musicBtn.innerHTML = "Music: OFF";
            sessionStorage.setItem("musicPlaying", "false");
        }
    };
}




