// ===== Tehtävä 1, OSA I: oman JSON-tietueen haku sivulle =====

// fetch hakee tiedoston palvelimelta. Vastaus tulee myöhemmin (Promise),
// joten jatko kirjoitetaan .then-ketjuun.
fetch("tietue.json")

  // 1. Tarkistetaan, onnistuiko haku, ja muutetaan JSON-teksti JS-olioksi
  .then(function (response) {
    // fetch ei pidä esim. 404-vastausta virheenä, joten tarkistus tehdään itse
    if (!response.ok) {
      throw new Error("HTTP-virhe " + response.status);
    }
    return response.json();
  })

  // 2. Valmis olio annetaan kerro()-funktiolle
  .then(function (responseJson) {
    kerro(responseJson);
  })

  // 3. Mikä tahansa virhe yllä päätyy tänne
  .catch(function (error) {
    console.error(error);
    document.getElementById("vastaus").innerHTML = "<p>Tietoa ei pystytä hakemaan.</p>";
  });

// Kirjoittaa tietueen tiedot sivulle.
// innerHTML on tässä turvallinen, koska data on omasta tiedostostamme eikä käyttäjältä.
function kerro(obj) {
  // Otsikko, kuvaus ja kuva
  let tiedot = "<h1>" + obj.otsikko + "</h1>"
    + "<p class='lead'>" + obj.kuvaus + "</p><hr>"
    + "<img src='" + obj.kuva + "' alt='" + obj.kuvaTeksti + "' class='img-fluid rounded mb-4'>";

  // Opintojakso on olio oliossa: arvot haetaan pistenotaatiolla
  tiedot += "<div class='text-center mb-4'>"
    + "<h2 class='h3'>Opintojakso</h2>"
    + "<p>Nimi: " + obj.opintojakso.nimi + "<br>"
    + "Tunnus: " + obj.opintojakso.tunnus + "<br>"
    + "Opintopisteet: " + obj.opintojakso.opintopisteet + "</p>"
    + "</div>";

  // Sisältö on taulukko merkkijonoja: käydään läpi for-silmukalla
  tiedot += "<h2 class='h3'>Sisältö</h2><ul>";
  for (let i = 0; i < obj.sisalto.length; i++) {
    tiedot += "<li>" + obj.sisalto[i] + "</li>";
  }
  tiedot += "</ul>";

  // Tekniikat on taulukko olioita: jokaisella aihe ja linkki
  tiedot += "<h2 class='h3'>Aiheet</h2><ul>";
  for (let i = 0; i < obj.tekniikat.length; i++) {
    tiedot += "<li><b>Aihe: " + obj.tekniikat[i].aihe + "</b> "
      + "<a href='" + obj.tekniikat[i].linkki + "'>" + obj.tekniikat[i].linkki + "</a></li>";
  }
  tiedot += "</ul>";

  // Kerätty HTML kirjoitetaan sivulle kerralla
  document.getElementById("vastaus").innerHTML = tiedot;
}
