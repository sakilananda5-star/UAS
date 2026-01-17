// Menangkap elemen tombol, input, dan daftar tugas
const btnTambah = document.getElementById('tambah-tugas');
const inputTugas = document.getElementById('tugas-baru');
const daftar = document.getElementById('daftar-tugas');

// Pasang event saat tombol diklik
btnTambah.addEventListener('click', tambahTugas);

// Pasang event saat Enter di input ditekan
inputTugas.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    tambahTugas();
  }
});

// Fungsi untuk menambah tugas baru
function tambahTugas() {
  const namaTugas = inputTugas.value.trim(); // Menghilangkan spasi kosong di kedua ujung
  if (namaTugas === "") {
    alert("Tugas tidak boleh kosong!");
    return; // Hentikan fungsi jika kosong
  }

  // Membuat elemen baru: <li>, checkbox, span, dan tombol hapus
  const li = document.createElement('li');
  
  // Checkbox untuk menandai selesai
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.className = 'cek-tugas';
  // Event jika checkbox berubah (cek/uncek)
  checkbox.addEventListener('change', function() {
    if (checkbox.checked) {
      li.classList.add('done'); // Tambah kelas .done agar teks coret
    } else {
      li.classList.remove('done');
    }
    updateTugasCount();
  });

  // Span untuk nama tugas
  const span = document.createElement('span');
  span.className = 'nama-tugas';
  span.textContent = namaTugas; // Mengatur teks tugas:contentReference[oaicite:3]{index=3}

  // Tombol hapus
  const btnHapus = document.createElement('button');
  btnHapus.className = 'hapus';
  btnHapus.textContent = 'Hapus';
  btnHapus.addEventListener('click', function() {
    daftar.removeChild(li); // Menghapus <li> dari <ul>
    updateTugasCount();
  });

  // Susun elemen di dalam li: checkbox, span, tombol hapus
  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(btnHapus);
  
  // Tambahkan <li> ke dalam daftar tugas (DOM)
  daftar.appendChild(li);

  inputTugas.value = ""; // Kosongkan input agar siap tugas baru
  updateTugasCount();
}

// Fungsi untuk memperbarui hitung total dan selesai
function updateTugasCount() {
  const semuaTugas = document.querySelectorAll('#daftar-tugas li'); // Semua <li> di dalam daftar
  const tugasSelesai = document.querySelectorAll('#daftar-tugas li input:checked'); // Checkbox yang tercentang
  document.getElementById('total-tugas').textContent = semuaTugas.length;
  document.getElementById('tugas-selesai').textContent = tugasSelesai.length;
}