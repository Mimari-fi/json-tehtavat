// ===== Tehtävä 2: Pokemon-haku (OSA I) ja kääntö (OSA II) =====
// Data: https://pokeapi.co/ (ilmainen, ei vaadi avainta)

// Sivun elementit haetaan kerran muuttujiin
const form = document.getElementById("hakulomake");
const nameInput = document.getElementById("pokemonName");
const nameArea = document.getElementById("nimi");
const imageArea = document.getElementById("kuva2");
const flipArea = document.getElementById("kaanna-alue");
const statsArea = document.getElementById("ominaisuudet");

// Viimeksi haetun Pokemonin tiedot talteen, jotta Käännä-nappi voi käyttää niitä
let currentPokemon = null;
// Näkyykö Pokemon tällä hetkellä selin
let showingBack = false;

// Lomakkeen lähetys (Hae-nappi tai Enter) käynnistää haun
form.addEventListener("submit", function (event) {
  event.preventDefault(); // estää sivun uudelleenlatauksen
  poke();
});

// Hakee Pokemonin tiedot rajapinnasta
function poke() {
  // trim() poistaa välilyönnit alusta ja lopusta, toLowerCase() muuttaa pieniksi kirjaimiksi
  const pokeName = nameInput.value.trim().toLowerCase();

  // Tyhjää hakua ei lähetetä
  if (pokeName === "") {
    nameArea.textContent = "Kirjoita ensin Pokemonin nimi.";
    return;
  }

  // Tyhjennetään edellinen tulos ja näytetään latausviesti
  nameArea.textContent = "Haetaan…";
  imageArea.innerHTML = "";
  flipArea.innerHTML = "";
  statsArea.innerHTML = "";
  currentPokemon = null;
  showingBack = false;

  // encodeURIComponent tekee syötteestä turvallisen osoitteen osan
  fetch("https://pokeapi.co/api/v2/pokemon/" + encodeURIComponent(pokeName))
    .then(function (response) {
      // 404 = Pokemonia ei löytynyt. Annetaan virheelle oma selkeä viesti.
      if (response.status === 404) {
        throw new Error("ei-loytynyt");
      }
      if (!response.ok) {
        throw new Error("HTTP-virhe " + response.status);
      }
      return response.json();
    })
    .then(function (responseJson) {
      pokekuva(responseJson);
    })
    .catch(function (error) {
      console.error(error);
      if (error.message === "ei-loytynyt") {
        // textContent: käyttäjän kirjoittama teksti näytetään tekstinä, ei HTML:nä
        nameArea.textContent = "Pokemonia \"" + pokeName + "\" ei löytynyt.";
      } else {
        nameArea.textContent = "Tietoa ei pystytä hakemaan.";
      }
    })
    .finally(function () {
      // Hakukenttä tyhjennetään haun jälkeen, onnistui se tai ei
      nameInput.value = "";
    });
}

// Näyttää Pokemonin nimen, kuvan edestä ja Käännä-napin
function pokekuva(obj) {
  currentPokemon = obj;

  // Nimi isolla alkukirjaimella (rajapinta palauttaa pienillä)
  const displayName = obj.name.charAt(0).toUpperCase() + obj.name.slice(1);
  nameArea.textContent = displayName;

  naytaKuva(obj.sprites.front_default, displayName + " edestä");

  // Käännä-nappi luodaan vasta ensimmäisen onnistuneen haun jälkeen
  flipArea.innerHTML = "<button type='button' class='btn btn-outline-primary' id='kaannaNappi'>Käännä</button>";
  document.getElementById("kaannaNappi").addEventListener("click", kaanna);
}

// Kirjoittaa kuvan kuva-alueelle. Kaikilla Pokemoneilla ei ole kaikkia kuvia (null).
function naytaKuva(url, altText) {
  if (url) {
    imageArea.innerHTML = "<img class='poke-sprite' src='" + url + "' alt='" + altText + "'>";
  } else {
    imageArea.innerHTML = "<p>Kuvaa ei ole saatavilla.</p>";
  }
}

// Kääntää Pokemonin selin tai takaisin edestä ja näyttää ominaisuudet
function kaanna() {
  if (currentPokemon === null) {
    return;
  }
  const displayName = nameArea.textContent;
  showingBack = !showingBack; // vaihtaa true <-> false

  if (showingBack) {
    naytaKuva(currentPokemon.sprites.back_default, displayName + " takaa");
  } else {
    naytaKuva(currentPokemon.sprites.front_default, displayName + " edestä");
  }

  naytaOminaisuudet(currentPokemon);
}

// Näyttää kolme ominaisuutta: tyypit, pituus ja paino
function naytaOminaisuudet(obj) {
  // types on taulukko olioita. map() poimii jokaisesta tyypin nimen uuteen taulukkoon.
  const types = obj.types.map(function (item) {
    return item.type.name;
  }).join(", ");

  // Rajapinta antaa pituuden desimetreinä ja painon hehtogrammoina,
  // joten jaetaan kymmenellä: metrit ja kilot
  const heightM = (obj.height / 10).toLocaleString("fi-FI");
  const weightKg = (obj.weight / 10).toLocaleString("fi-FI");

  statsArea.innerHTML =
    "<h2 class='h5'>Ominaisuudet</h2>"
    + "<dl class='data-list mb-0'>"
    + "<dt>Tyyppi</dt><dd>" + types + "</dd>"
    + "<dt>Pituus</dt><dd>" + heightM + " m</dd>"
    + "<dt>Paino</dt><dd class='mb-0'>" + weightKg + " kg</dd>"
    + "</dl>";
}
