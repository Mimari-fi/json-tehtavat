// ===== Tehtävä 1, OSA II: kurssitoteutuksen tiedot JSON-tiedostosta =====

fetch("toteutus.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("HTTP-virhe " + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    naytaToteutus(data);
  })
  .catch(function (error) {
    console.error(error);
    document.getElementById("vastaus").innerHTML = "<p>Tietoa ei pystytä hakemaan.</p>";
  });

// Muuttaa ISO-päivämäärän (2025-01-13) suomalaiseen muotoon (13.1.2025)
function suomiPvm(isoPvm) {
  return new Date(isoPvm).toLocaleDateString("fi-FI");
}

// Kirjoittaa toteutuksen tiedot kortiksi
function naytaToteutus(data) {
  // join(", ") yhdistää taulukon nimet yhdeksi merkkijonoksi pilkuilla erotettuna
  const nimet = data.osallistujat.join(", ");

  // Template literal (`...`) on vaihtoehto +-merkeillä yhdistämiselle:
  // muuttujat kirjoitetaan ${muuttuja}-muotoon suoraan tekstin sekaan.
  const html = `
    <div class="card" style="max-width: 36rem;">
      <img src="${data.kuva}" alt="${data.kuvaTeksti}" class="card-img-top">
      <div class="card-body">
        <h2 class="card-title h3">${data.toteutus}</h2>
        <p class="text-body-secondary">${data.oppilaitos}</p>
        <dl class="data-list mb-0">
          <dt>Osallistujia</dt>
          <dd>${data.osallistujia} kpl</dd>
          <dt>Osallistujat</dt>
          <dd>${nimet}</dd>
          <dt>Ajankohta</dt>
          <dd>${suomiPvm(data.alkaa)}–${suomiPvm(data.paattyy)}</dd>
          <dt>Kesto</dt>
          <dd class="mb-0">${data.kestoViikkoina} viikkoa</dd>
        </dl>
      </div>
    </div>`;

  document.getElementById("vastaus").innerHTML = html;
}
