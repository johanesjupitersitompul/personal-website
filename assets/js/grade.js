const form = document.getElementById('grade-form');
const message = document.getElementById('grade-message');
const resultBox = document.getElementById('result');
const history = document.getElementById('history');
const historyEmpty = document.getElementById('history-empty');

// Mengubah rata-rata (sudah dibulatkan) menjadi huruf dan grade point
function convertGrade(score) {
  if (score >= 96) return { letter: 'A', point: 4.00 };
  if (score >= 90) return { letter: 'A-', point: 3.67 };
  if (score >= 86) return { letter: 'B+', point: 3.33 };
  if (score >= 80) return { letter: 'B', point: 3.00 };
  if (score >= 76) return { letter: 'B-', point: 2.67 };
  if (score >= 70) return { letter: 'C+', point: 2.33 };
  if (score >= 65) return { letter: 'C', point: 2.00 };
  if (score >= 60) return { letter: 'C-', point: 1.67 };
  if (score >= 55) return { letter: 'D+', point: 1.33 };
  if (score >= 50) return { letter: 'D', point: 1.00 };
  return { letter: 'F', point: 0.00 };
}

function showMessage(text, isError) {
  message.textContent = text;
  message.classList.remove('hidden', 'bg-red-100', 'text-red-700', 'bg-emerald-100', 'text-emerald-700');
  message.classList.add(...(isError ? ['bg-red-100', 'text-red-700'] : ['bg-emerald-100', 'text-emerald-700']));
}

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('student-name').value.trim();
  const nim = document.getElementById('student-id').value.trim();
  const scoreInputs = ['score1', 'score2', 'score3'].map(id => document.getElementById(id));

  // Validasi
  if (name === '' || nim === '') {
    showMessage('Nama dan NIM wajib diisi.', true);
    return;
  }

  const scores = [];
  for (const input of scoreInputs) {
    const value = input.value.trim();
    const number = Number(value);
    if (value === '' || isNaN(number) || number < 0 || number > 100) {
      showMessage('Setiap nilai harus berupa angka antara 0 dan 100.', true);
      input.focus();
      return;
    }
    scores.push(number);
  }

  // Hitung
  const average = (scores[0] + scores[1] + scores[2]) / 3;
  const grade = convertGrade(Math.round(average));

  // Tampilkan hasil
  document.getElementById('out-name').textContent = name;
  document.getElementById('out-id').textContent = nim;
  document.getElementById('out-avg').textContent = average.toFixed(2);
  document.getElementById('out-letter').textContent = grade.letter;
  document.getElementById('out-point').textContent = grade.point.toFixed(2);
  resultBox.classList.remove('hidden');
  showMessage('Perhitungan berhasil.', false);

  // Tambah ke riwayat
  historyEmpty.classList.add('hidden');
  const item = document.createElement('li');
  item.className = 'rounded-lg bg-slate-50 px-3 py-2';
  item.textContent = name + ' (' + nim + ') - Rata-rata ' + average.toFixed(2) + ' - ' + grade.letter + ' (' + grade.point.toFixed(2) + ')';
  history.prepend(item);
});

document.getElementById('reset-btn').addEventListener('click', function () {
  form.reset();
  resultBox.classList.add('hidden');
  message.classList.add('hidden');
});