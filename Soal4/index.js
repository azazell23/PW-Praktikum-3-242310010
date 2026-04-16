function countHasil(e) {
  e.preventDefault();

  let saldo = Number(document.getElementById("saldo").value);
  const bunga = Number(document.getElementById("bunga").value);
  const waktu = Number(document.getElementById("waktu").value);

  // set the values
  document.getElementById("saldo-output").innerText = saldo;
  document.getElementById("bunga-output").innerText = bunga + "%";
  document.getElementById("waktu-output").innerText = waktu + " bulan";

  let hasilText = "";

  for (let i = 1; i <= waktu; i++) {
    const bungaPercent = bunga / 100;
    saldo = saldo + saldo * bungaPercent;
    hasilText += "Bulan ke-" + i + " : " + saldo + "\n";
  }

  document.getElementById("hasil").innerText = hasilText;
}
