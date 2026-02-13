let timerRunning = false;
let sessionCount = 0;
let totalMinutes = 0;

document.getElementById("addTask").addEventListener("click", function () {

    let name = document.getElementById("taskName").value;
    let hrs = Number(document.getElementById("hours").value) || 0;
    let mins = Number(document.getElementById("minutes").value) || 0;
    let secs = Number(document.getElementById("seconds").value) || 0;

    let totalTime = (hrs * 3600) + (mins * 60) + secs;

    if (name === "" || totalTime <= 0) {
        alert("Enter valid task and time");
        return;
    }

    let li = document.createElement("li");
    li.innerText = name + " ";

    let startBtn = document.createElement("button");
    startBtn.innerText = "Start";

    li.appendChild(startBtn);
    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskName").value = "";
    document.getElementById("hours").value = "";
    document.getElementById("minutes").value = "";
    document.getElementById("seconds").value = "";

    startBtn.addEventListener("click", function () {

        if (timerRunning) {
            alert("Finish current session first!");
            return;
        }

        startTimer(totalTime, li, name);
    });
});

function startTimer(time, taskElement, taskName) {

    timerRunning = true;
    let originalMinutes = Math.floor(time / 60);

    function countDown() {

        if (time > 0) {

            let h = Math.floor(time / 3600);
            let m = Math.floor((time % 3600) / 60);
            let s = time % 60;

            document.getElementById("timer").innerText =
                h + "h " + m + "m " + s + "s";

            time--;

            setTimeout(countDown, 1000);

        } else {

            timerRunning = false;
            document.getElementById("timer").innerText = "Completed: " + taskName;

            document.getElementById("completedList").appendChild(taskElement);

            sessionCount++;
            totalMinutes += originalMinutes;

            document.getElementById("sessionCount").innerText = sessionCount;
            document.getElementById("totalMinutes").innerText = totalMinutes;
            document.getElementById("alertSound").play();
        }
    }

    countDown();
}
