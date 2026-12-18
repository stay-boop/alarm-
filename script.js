const currentTime = document.querySelector("h1");
const content = document.querySelector(".content");
const selectMenu = document.querySelectorAll("select");
const setAlarmBtn = document.querySelector("button");

let alarmTime,isAlarmSet = false;
const ringTone = new Audio("rick-roll_B9ZrDk1.mp3");
let snoozTimeoutId = null;
const snoozbtn = document.createElement("button");
document.querySelector(".wrapper").appendChild(snoozbtn); 
for (let i = 12; i > 0; i--) {
        i = i < 10 ? "0" + i : i;
        let option = `<option value="${i}">${i}</option>`;
        selectMenu[0].firstElementChild.insertAdjacentHTML
        ("afterend",option)
}
for (let i = 59; i >= 0; i--) {
    i = i < 10 ? "0" + i : i;
    let option = `<option value="${i}">${i}</option>`;
    selectMenu[1].firstElementChild.insertAdjacentHTML("afterend", option);
}
for(let i = 2; i > 0; i--) {                                
    let ampm = i == 1 ? "AM" : "PM";
    let option = `<option value="${ampm}">${ampm}</option>`;
    selectMenu[2].firstElementChild.insertAdjacentHTML("afterend", option);
}
setInterval(() => {
    let date = new Date();
    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();
    let ampm = "AM";
    if(h >= 12){
        h = h - 12;
        ampm = "PM";
    }
     h = h == 0 ? h = 12 : h;
     h = h < 10 ? "0" + h : h;
     m = m < 10 ? "0" + m : m;
     s = s < 10 ? "0" + s : s;
     currentTime.innerText = `${h}:${m}:${s} ${ampm}`;
     if(alarmTime == `${h}:${m} ${ampm}`) {
        alarmTime = "";
        ringTone.currentTime = 0;
        ringTone.play().catch(() => {});
        ringTone.loop = true;
        snoozbtn.style.display = "block";
     }
},1000)
function setAlarm(){
    if(isAlarmSet) {
        clearTimeout(snoozTimeoutId);
        snoozTimeoutId = null;
        alarmTime = "";
        ringTone.pause();
        ringTone.currentTime = 0;
        snoozbtn.style.display = "none";
        content.classList.remove("disable");
        setAlarmBtn.innerText = "Set Alarm";
        isAlarmSet = false;
        selectMenu.forEach((s) => s.selectedIndex = 0);
        return;
    }
    let hour =selectMenu[0].value;
    let minute = selectMenu[1].value;
    let ampm = selectMenu[2].value;
    let time = `${hour}:${minute} ${ampm}`;
    if(time.includes("Hour") || time.includes("Minute") || time.includes("AM/PM")) {
       return alert("Please, select a valid time to set Alarm gng!");
    }
    alarmTime = time;
    isAlarmSet = true;
    content.classList.add("disable")
    setAlarmBtn.innerText = "Clear Alarm";
}
setAlarmBtn.addEventListener("click", setAlarm);
const snoozMins = document.createElement("select");
for (let i = 1; i <= 10; i++) {
    const o =  document.createElement("option");
    o.value = i;
    o.textContent = i;
    snoozMins.appendChild(o);
}
snoozbtn.innerText = "Snooze " + snoozMins.value + " min";
document.querySelector(".wrapper").appendChild(snoozMins);
snoozbtn.style.display = "none";
snoozMins.addEventListener("change", () => {
    const mins = Number(snoozMins.value);
    snoozbtn.innerText ="Snooze " + snoozMins.value + " min";
});

snoozbtn.addEventListener("click", () => {
    snoozbtn.innerText = `Snooze ${snoozMins.value} min`;
    const mins = Number(snoozMins.value)*60*1000;
    clearTimeout(snoozTimeoutId);
    snoozbtn.style.display = "none";
    alarmTime ="";
    ringTone.pause();
    ringTone.currentTime = 0;
    snoozTimeoutId = setTimeout(() => {
        ringTone.currentTime =0;
        ringTone.play().catch(() => {});
        ringTone.loop = true;
        snoozbtn.style.display = "block";
    }, mins);
});

const ringtonePick = document.createElement("select");
ringtonePick.innerHTML = `
    <option value="rick-roll_B9ZrDk1.mp3">Rick Roll</option>
    <option value="alert_meme.mp3">Alert Meme</option>
    <option value="chicken_roar.mp3">Chicken Roar</option>
`;
document.querySelector(".wrapper").appendChild(ringtonePick);
ringtonePick.addEventListener("change", () => {
    ringTone.src = ringtonePick.value;
    ringTone.load();
});
snoozMins.insertAdjacentText("afterend", " pick snooze duration");
ringtonePick.insertAdjacentText("afterend", " pick ringtone");
