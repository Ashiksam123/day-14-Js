async function fetchDefinition() {
  let word = document.getElementById("word").value;
  let response = await
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
  let data = await response.json();
  if (data.title === "No Definitions Found") {
    document.getElementById("definition").innerText = "Word not found.";
    return;
  }
  document.getElementById("definition").innerText = `${data[0].word}: 
${data[0].meanings[0].definitions[0].definition}`;
}
document.getElementById("getDefinition").addEventListener("click",
  fetchDefinition);

// smp-2
const API_KEY = "DEMO_KEY";

async function loadAPOD() {
  const date = document.getElementById("datePicker").value;
  const url = `https://www.bing.com/ck/a?!&&p=99b1e175292f0777b18d06965c36d8be0f4f532e9a4c4d1c869b1561c3d1177dJmltdHM9MTc2MjgxOTIwMA&ptn=3&ver=2&hsh=4&fclid=02b90a61-70e1-6c3c-0f94-1c5f719e6d12&u=a1L2ltYWdlcy9zZWFyY2g_cT1uYXNhK2ltYWdlcyZpZD01MzFBRDFGQ0MwNkJDRDc4Q0E2MDVDRjA0Qzk4MTk5REUxOTNEOTE1JkZPUk09SUFDRklS?api_key=${API_KEY}${date ? "&date=" + date : ""}`;
  const res = await fetch(url);
  const data = await res.json();

  document.getElementById("title").innerText = data.title;
  document.getElementById("desc").innerText = data.explanation;

  const mediaDiv = document.getElementById("media");
  mediaDiv.innerHTML = data.media_type === "image"
    ? `<img src="${data.url}" width="600">`
    : `<iframe src="${data.url}" width="600" height="400"></iframe>`;
}

loadAPOD();

// mp-1
let startTime, endTime, currentSentence;

async function startTest() {
  const res = await fetch("https://api.quotable.io/random");
  const data = await res.json();
  currentSentence = data.content;
  document.getElementById("sentence").innerText = currentSentence;
  document.getElementById("input").value = "";
  document.getElementById("result").innerText = "";
  startTime = null;
}

document.getElementById("input").addEventListener("input", () => {
  if (!startTime) startTime = new Date();
  if (document.getElementById("input").value === currentSentence) {
    endTime = new Date();
    const timeTaken = (endTime - startTime) / 1000 / 60;
    const wordCount = currentSentence.split(" ").length;
    const wpm = Math.round(wordCount / timeTaken);
    document.getElementById("result").innerText = `Speed: ${wpm} WPM`;
  }
});

startTest();

// mp-2

const API_KEYS = "YOUR_API_KEY";

async function getAQI() {
  const coords = document.getElementById("citySelect").value.split(",");
  const lat = coords[0], lon = coords[1];
  const url = `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;

  const res = await fetch(url);
  const data = await res.json();
  const aqi = data.list[0].main.aqi;
  const components = data.list[0].components;

  document.getElementById("aqi").innerText = `AQI: ${aqi}`;
  document.getElementById("pollutants").innerText =
    `PM2.5: ${components.pm2_5}, PM10: ${components.pm10}, CO: ${components.co}, NO2: ${components.no2}`;

  let advice = "";
  if (aqi === 1) advice = "Good: Safe to go outside.";
  else if (aqi === 2) advice = "Fair: Sensitive groups should be cautious.";
  else if (aqi === 3) advice = "Moderate: Limit outdoor activity if sensitive.";
  else if (aqi === 4) advice = "Poor: Unhealthy, avoid outdoor activity.";
  else advice = "Very Poor: Hazardous, stay indoors.";

  document.getElementById("advice").innerText = advice;
}

getAQI();
