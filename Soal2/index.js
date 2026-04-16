const data = [
  {
    kota: "jakarta",
    harga: { eksekutif: 70000, bisnis: 40000, ekonomi: 10000 },
  },
  { kota: "solo", harga: { eksekutif: 80000, bisnis: 50000, ekonomi: 20000 } },
  {
    kota: "surabaya",
    harga: { eksekutif: 90000, bisnis: 60000, ekonomi: 30000 },
  },
];

const submitTiket = (e) => {
  e.preventDefault();
  const nama = document.getElementById("nama").value;
  const tujuan = document.getElementById("tujuan").value;
  const kelas = document.getElementById("kelas").value;
  const jmlTiket = document.getElementById("jml-tiket").value;
  const statusMember = document.getElementsByName("status-member");
  let diskon = 0;

  statusMember.forEach((status) => {
    if (status.checked && status.value == "member") diskon = 10;
  });

  let hargaTiket = 0;
  data.forEach((data) => {
    if (tujuan == data.kota) {
      hargaTiket = data.harga[kelas];
    }
  });

  const subtotal = hargaTiket * jmlTiket;
  const totalBayar = subtotal - (subtotal * diskon) / 100;

  // update the ui
  document.getElementById("output-harga").innerText = hargaTiket;
  document.getElementById("output-subtotal").innerText = subtotal;
  document.getElementById("output-diskon").innerText = diskon + "%";
  document.getElementById("output-total").innerText = totalBayar;
};
