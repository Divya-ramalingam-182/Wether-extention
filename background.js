const CITY = "Bengaluru";   // change to your city
const COLD_BELOW = 20;      // °C -> wear jerkin
const HOT_ABOVE = 28;       // °C -> normal light clothes
const RAIN_CHANCE = 50;     // % -> take umbrella

async function getAdvice() {
  const geo = await (await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${CITY}&count=1`
  )).json();
  const { latitude, longitude } = geo.results[0];

  const data = await (await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}` +
    `&current=apparent_temperature&hourly=precipitation_probability` +
    `&forecast_hours=3&timezone=auto`
  )).json();

  const temp = data.current.apparent_temperature;
  const rain = Math.max(...data.hourly.precipitation_probability);

  let advice;
  if (temp < COLD_BELOW) advice = `${temp}°C, it's cold. Wear a jerkin.`;
  else if (temp > HOT_ABOVE) advice = `${temp}°C, it's hot. No one can handle you only i can remind you for everything Love yourself deeply!Wear normal light clothes, no heavy dress.`;
  else advice = `${temp}°C, pleasant weather.No one can handle you only i can remind you for everything Love yourself deeply! Normal clothes are fine.`;

  if (rain >= RAIN_CHANCE) advice += ` Rain chance ${rain}%. No one can handle you only i can remind you for everything Love yourself deeply!Take an umbrella.`;
  return advice;
}

async function checkWeather() {
  try {
    const message = await getAdvice();
    chrome.notifications.create({
      type: "basic",
      iconUrl: "icon.png",
      title: "Weather reminder",
      message,
    });
  } catch (e) {
    console.error("Weather fetch failed:", e);
  }
}

function start() {
  chrome.alarms.create("weather", { periodInMinutes: 60 });
  chrome.action.setBadgeText({ text: "ON" });
  checkWeather();
}

function stop() {
  chrome.alarms.clear("weather");
  chrome.action.setBadgeText({ text: "" });
}

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "weather") checkWeather();
});

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.action === "start") start();
  if (msg.action === "stop") stop();
});

chrome.runtime.onStartup.addListener(async () => {
  const { enabled } = await chrome.storage.local.get("enabled");
  if (enabled) start();
});