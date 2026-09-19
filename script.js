function openFeatures() {
    const allElem = document.querySelectorAll(".elem");
    const fullElem = document.querySelectorAll(".fullelem");
    const backBtn = document.querySelectorAll(".fullelem .back");

    // Open full feature on click
    allElem.forEach((elem, index) => {
        elem.addEventListener("click", () => {
            fullElem[index].style.display = "block";
        });
    });

    // Close full feature
    backBtn.forEach((btn, index) => {
        btn.addEventListener("click", () => {
            fullElem[index].style.display = "none";
        });
    });
}
openFeatures()

function setTheme() {
    var theme = document.querySelector('.layer button')
    var rootElement = document.documentElement

    var flag = 0;
    theme.addEventListener('click', function () {
        if (flag == 0) {
            theme.innerHTML = '<i class="ri-sun-line"></i>'
            rootElement.style.setProperty('--txt', '#ffffffff')
            rootElement.style.setProperty('--outline', '#282828ff')
            rootElement.style.setProperty('--bg', '#000000ff')
            flag = 1
        }
        else if (flag == 1) {
            theme.innerHTML = '<i class="ri-moon-line"></i>'
            rootElement.style.setProperty('--txt', '#000000ff')
            rootElement.style.setProperty('--outline', '#ffffffff')
            rootElement.style.setProperty('--bg', '#ffffff36')
            flag = 0
        }
    })

}
setTheme()

function datatime() {
    var date = document.querySelector("h2");
    var time = document.querySelector("h1");

    const totalDaysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

    const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    var dates = new Date();
    var day = totalDaysOfWeek[dates.getDay()];
    var hours = dates.getHours()
    var min = dates.getMinutes()
    var sec = dates.getSeconds()
    var month = monthNames[dates.getMonth()]
    var todayDate = dates.getDate()
    var year = dates.getFullYear()
    date.innerHTML = `${todayDate} ${month} ,${year}`
    if (hours > 12) {
        time.innerHTML = `${day}, ${String(hours - 12).padStart('2', '0')}:${String(min).padStart('2', '0')}:${String(sec).padStart('2', '0')} PM`;
    }
    else {
        time.innerHTML = `${day}, ${String(hours).padStart('2', '0')}:${String(min).padStart('2', '0')}:${String(sec).padStart('2', '0')} AM`;
    }
}

setInterval(function () {
    datatime();
}, 1000)

function getUserLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const city = await getCityName(lat, lon);
      await getWeather(city);
    },
    (error) => {
      console.error("Location error:", error);
    }
  );
}

getUserLocation();

async function getCityName(lat, lon) {
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;

  const res = await fetch(url);
  const data = await res.json();

  const city =
    data.address.city ||
    data.address.town ||
    data.address.village ||
    "Unknown location";

  document.querySelector(".left h3").innerHTML = city;
  return city; 
}

async function getWeather(city) {
  const url = `https://wttr.in/${city}?format=j1`;

  const res = await fetch(url);
  const data = await res.json();
  console.log(data);

    const weather = data.current_condition[0]; 
    const description = weather.weatherDesc[0].value; 
    const precipitation = weather.precipMM; 
    const humidity = weather.humidity; 
    const wind = weather.windspeedKmph; 
    const temperature = weather.temp_C; 

    // Update your HTML
    const rightDiv = document.querySelector(".right");
    rightDiv.querySelector("h1").innerHTML = `${temperature}<span>°C</span>`;
    rightDiv.querySelector("p").innerText = description;
    const h2s = rightDiv.querySelectorAll("h2");
    h2s[0].innerText = `Precipitation: ${precipitation} mm`;
    h2s[1].innerText = `Humidity: ${humidity}%`;
    h2s[2].innerText = `Wind: ${wind} km/h`;
  }
function todoList() {
    var currentTask = []

    if (localStorage.getItem('currentTask')) {
        currentTask = JSON.parse(localStorage.getItem('currentTask'))
    }

    function renderTask() {
        var allTask = document.querySelector(".alltask")
        var sum = ''

        currentTask.forEach(function (elem, idx) {
            sum += `    <div class="task">
                <h1>${elem.task}   ${elem.imp ? `<span class="imp">(Imp)</span>` : ""}</h1>
                <button id="${idx}" >Completed</button>
            </div>`
        })
        allTask.innerHTML = sum;

        localStorage.setItem('currentTask', JSON.stringify(currentTask))


        document.querySelectorAll('.task button').forEach(function (btn) {
            btn.addEventListener('click', function () {
                currentTask.splice(btn.id, 1)
                renderTask()
            })
        })
    }
    renderTask()

    var form = document.querySelector(".addtask form")
    let taskinput = document.querySelector(".addtask form input")
    let taskdes = document.querySelector(".addtask form textarea")
    let taskCheck = document.querySelector(".mark-imp #check")

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        // 🔴 Validation check
        if (taskinput.value.trim() === "") {
            alert("Please enter a task name");
            return; // stop execution
        }

        currentTask.push({
            task: taskinput.value.trim(),
            details: taskdes.value.trim(),
            imp: taskCheck.checked
        });

        renderTask();

        // reset form
        taskinput.value = "";
        taskdes.value = "";
        taskCheck.checked = false;
    });


}
todoList()

function dailyPlanner() {
    var planner = document.querySelector(".planner-container")
    var hours = Array.from({ length: 18 }, (_, idx) => `${6 + idx}:00 - ${7 + idx}:00`)

    var PlanData = JSON.parse(localStorage.getItem('PlanData')) || {}

    var planSum = ``;
    hours.forEach(function (elem, idx) {
        var savedData = PlanData[idx] || '';

        planSum += ` <div class="plan-timer">
          <p>${elem}</p>
          <input type="text" name="" id="${idx}" placeholder="..." value=${savedData}>
        </div>`

    })
    planner.innerHTML = planSum

    let planInput = document.querySelectorAll(".plan-timer input")


    planInput.forEach(function (elem) {
        elem.addEventListener("input", function () {
            PlanData[elem.id] = elem.value;
            localStorage.setItem('PlanData', JSON.stringify(PlanData))
        })

    })

}
dailyPlanner()

function motivQoute() {
    var qoutes = document.querySelector(".motiv-box .qoute h1");
    var author = document.querySelector(".motiv-box .author p");
    async function fetchqoute() {

        let raw = await fetch('https://stoic-quotes.com/api/quote');
        let qoute = await raw.json();

        qoutes.innerHTML = qoute.text;
        author.innerHTML = qoute.author;

    } fetchqoute()

}
motivQoute();

function pomodoroTimer() {

    var timerInterval = null;
    var totalSec = 25 * 60;
    var timer = document.querySelector(".timer h1")
    function updateTimer() {
        var minutes = Math.floor(totalSec / 60);
        var sec = totalSec % 60;

        timer.innerHTML = `${String(minutes).padStart('2', '0')}:${String(sec).padStart('2', '0')}`;
    }



    var start = document.querySelector(".timer #start");
    var pause = document.querySelector(".timer #pause");
    var reset = document.querySelector(".timer #reset");
    function startTimer() {
        clearInterval(timerInterval)
        timerInterval = setInterval(function () {
            if (totalSec > 0) {
                totalSec--
                updateTimer()
            }

        }, 100)
    }
    function pauseTimer() {
        clearInterval(timerInterval)
    }
    function resetTimer() {
        totalSec = 25 * 60;
        clearInterval(timerInterval)
        updateTimer()
    }
    start.addEventListener('click', startTimer)
    pause.addEventListener('click', pauseTimer)
    reset.addEventListener('click', resetTimer)
}
pomodoroTimer()

function Dailygoal() {
    var currentgoals = [];

    // Get today's date in YYYY-MM-DD format
    var today = new Date().toISOString().split('T')[0];

    // Check if we have saved goals AND the saved date is today
    if (localStorage.getItem('currentgoals') && localStorage.getItem('goalDate') === today) {
        currentgoals = JSON.parse(localStorage.getItem('currentgoals'));
    } else {
        // If no goals for today, reset
        localStorage.removeItem('currentgoals');
        localStorage.setItem('goalDate', today);
        currentgoals = [];
    }

    function rendergoals() {
        var allgoals = document.querySelector(".allgoals");
        var sum = '';

        currentgoals.forEach(function (elem, idx) {
            sum += `<div class="goals">
                        <h1>${elem.goals} ${elem.imp ? `<span class="imp">(Imp)</span>` : ""}</h1>
                        <input type="radio" name="" id="${idx}">
                    </div>`;
        });
        allgoals.innerHTML = sum;

        // Save current goals and today's date
        localStorage.setItem('currentgoals', JSON.stringify(currentgoals));
        localStorage.setItem('goalDate', today);
    }
    rendergoals();

    var form = document.querySelector(".addgoals form");
    let goalsinput = document.querySelector(".addgoals form input");
    let goalsdes = document.querySelector(".addgoals form textarea");
    let goalsCheck = document.querySelector(".mark-imp #check");

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (goalsinput.value.trim() === "") {
            alert("Please enter a goals name");
            return;
        }

        currentgoals.push({
            goals: goalsinput.value.trim(),
            details: goalsdes.value.trim(),
            imp: goalsCheck.checked
        });

        rendergoals();

        goalsinput.value = "";
        goalsdes.value = "";
        goalsCheck.checked = false;
    });
}

Dailygoal();
