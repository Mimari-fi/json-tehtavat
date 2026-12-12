// ===== Tehtävä 3: Helsingin sää OpenWeather-rajapinnasta =====

// API-avain on opettajalta. Selaimessa ajettava koodi on aina julkista,
// joten avain näkyy kaikille. Oikeassa palvelussa haku tehtäisiin palvelimen kautta.
const API_KEY = "1ee987c0cba3d371c1b5b7665a1bf540";
const CITY_ID = 658225; // Helsingin tunnus OpenWeatherissa

// units=metric: lämpötila celsiuksina ja tuuli m/s, lang=fi: kuvaus suomeksi
const url = "https://api.openweathermap.org/data/2.5/weather?id=" + CITY_ID
  + "&appid=" + API_KEY + "&lang=fi&units=metric";

// Sivun latausaika kirjoitetaan heti, kun skripti ajetaan
const loadTime = new Date();
document.getElementById("latausaika").textContent =
  "Sivu ladattu " + loadTime.toLocaleString("fi-FI");

fetch(url)
  .then(function (response) {
    if (!response.ok) {
      throw new Error("HTTP-virhe " + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    naytaSaa(data);
  })
  .catch(function (error) {
    console.error(error);
    document.getElementById("saa").innerHTML = "<p>Säätietoja ei pystytä hakemaan.</p>";
  });

// Muotoilee luvun suomalaisittain yhdellä desimaalilla (esim. -2,4)
function luku(value) {
  return value.toLocaleString("fi-FI", { maximumFractionDigits: 1 });
}

// Kirjoittaa säätiedot sivulle
function naytaSaa(data) {
  // weather on taulukko, jonka ensimmäinen alkio [0] sisältää kuvauksen ja kuvakkeen
  const weather = data.weather[0];
  // Kuvaus isolla alkukirjaimella ("hajanaisia pilviä" -> "Hajanaisia pilviä")
  const description = weather.description.charAt(0).toUpperCase() + weather.description.slice(1);
  const iconUrl = "https://openweathermap.org/img/wn/" + weather.icon + "@2x.png";

  // dt on havainnon aika sekunteina vuodesta 1970. Date haluaa millisekunnit: * 1000
  const observed = new Date(data.dt * 1000).toLocaleTimeString("fi-FI", {
    hour: "2-digit",
    minute: "2-digit"
  });

  const html = `
    <div class="card" style="max-width: 24rem;">
      <div class="card-body">
        <div class="d-flex align-items-center gap-3 mb-3">
          <img src="${iconUrl}" alt="" width="100" height="100" class="weather-icon">
          <div>
            <p class="display-5 mb-0">${luku(data.main.temp)} °C</p>
            <p class="mb-0">${description}</p>
          </div>
        </div>
        <dl class="data-list mb-0">
          <dt>Tuntuu kuin</dt>
          <dd>${luku(data.main.feels_like)} °C</dd>
          <dt>Tuuli</dt>
          <dd>${luku(data.wind.speed)} m/s</dd>
          <dt>Havainto</dt>
          <dd class="mb-0">klo ${observed}</dd>
        </dl>
      </div>
    </div>`;

  document.getElementById("saa").innerHTML = html;
}
