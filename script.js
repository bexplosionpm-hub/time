const date = document.querySelector(".date");
const format = document.querySelector(".format");
const num = document.querySelector(".num");

const daysofWeek = [
  "Sunday",
  "Monday",
  "Tuesday",
  " Wednesday",
  "Thursday",
  "Friday",
  "saturday",
];

let dateNow = new Date();
let hours = dateNow.getHours();
let minutes = dateNow.getMinutes();
let seconds = dateNow.getSeconds();
let milSec = dateNow.getMilliseconds();
if (hours >= 12) format.innerHTML = "PM";
else format.innerHTML = "AM";
if (hours > 12) hours = hours - 12;

if (hours < 10) hours = `0${hours}`;
if (minutes < 10) minutes = "0" + minutes;
if (seconds < 10) seconds = "0" + seconds;
if (milSec < 10) milSec = "0" + milSec;

const curWeek = dateNow.getDay();
const curdate = dateNow.getDate();
const curMonth = dateNow.getMonth();
const curYear = dateNow.getFullYear();

date.innerHTML = `${daysofWeek[curWeek]} | ${curdate}.${curMonth}.${curYear}`;
num.innerHTML = `${hours}:${minutes}:${seconds}:${milSec}`;

setInterval(() => {
  let dateNow = new Date();
  let hours = dateNow.getHours();
  let minutes = dateNow.getMinutes();
  let seconds = dateNow.getSeconds();
  let milSec = dateNow.getMilliseconds();
  if (hours >= 12) format.innerHTML = "PM";
  else format.innerHTML = "AM";
  if (hours > 12) hours = hours - 12;

  if (hours < 10) hours = `0${hours}`;
  if (minutes < 10) minutes = "0" + minutes;
  if (seconds < 10) seconds = "0" + seconds;
  if (milSec < 10) milSec = "0" + milSec;

  const curWeek = dateNow.getDay();
  const curdate = dateNow.getDate();
  const curMonth = dateNow.getMonth();
  const curYear = dateNow.getFullYear();

  date.innerHTML = `${daysofWeek[curWeek]} | ${curdate}.${curMonth}.${curYear}`;
  num.innerHTML = `${hours}:${minutes}:${seconds}:${milSec}`;
}, 10);
