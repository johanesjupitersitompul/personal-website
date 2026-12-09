const regForm = document.getElementById('reg-form');

// Aturan tiap field: fungsi mengembalikan teks error, atau '' jika valid
const rules = {
  'first-name': function (v) {
    if (v === '') return 'First name wajib diisi.';
    if (v.length > 40) return 'Maksimal 40 karakter.';
    return '';
  },
  'last-name': function (v) {
    if (v === '') return 'Last name wajib diisi.';
    if (v.length > 40) return 'Maksimal 40 karakter.';
    return '';
  },
  'nim': function (v) {
    if (v === '') return 'NIM wajib diisi.';
    if (!/^[0-9]+$/.test(v)) return 'NIM hanya boleh berisi angka.';
    if (v.length > 7) return 'NIM maksimal 7 digit.';
    return '';
  },
  'phone': function (v) {
    if (v === '') return 'Nomor telepon wajib diisi.';
    if (!/^[0-9]+$/.test(v)) return 'Nomor telepon hanya boleh berisi angka.';
    if (v.length > 15) return 'Nomor telepon maksimal 15 digit.';
    return '';
  },
  'email': function (v) {
    if (v === '') return 'Email wajib diisi.';
    if (!/^[A-Za-z0-9.]+@unai\.edu$/.test(v)) return 'Gunakan email berdomain @unai.edu (huruf, angka, titik).';
    return '';
  },
  'password': function (v) {
    if (v === '') return 'Password wajib diisi.';
    if (v.length < 8) return 'Minimal 8 karakter.';
    if (v.length > 16) return 'Maksimal 16 karakter.';
    if (!/^[A-Za-z0-9]+$/.test(v)) return 'Tidak boleh ada simbol atau spasi.';
    if (!/[A-Z]/.test(v)) return 'Harus ada minimal 1 huruf besar.';
    if (!/[a-z]/.test(v)) return 'Harus ada minimal 1 huruf kecil.';
    if (!/[0-9]/.test(v)) return 'Harus ada minimal 1 angka.';
    return '';
  }
};

// Menampilkan atau menghapus pesan error pada satu field
function validateField(id) {
  const input = document.getElementById(id);
  const errorBox = input.parentElement.querySelector('.error');
  const text = rules[id](input.value.trim());

  if (text !== '') {
    errorBox.textContent = text;
    errorBox.classList.remove('hidden');
    input.classList.add('border-red-500', 'ring-2', 'ring-red-200');
    input.classList.remove('border-slate-300');
    return false;
  }

  errorBox.classList.add('hidden');
  input.classList.remove('border-red-500', 'ring-2', 'ring-red-200');
  input.classList.add('border-slate-300');
  return true;
}

regForm.addEventListener('submit', function (event) {
  event.preventDefault();

  let allValid = true;
  for (const id in rules) {
    if (!validateField(id)) allValid = false;
  }

  if (allValid) {
    alert("Registration Successful");
    regForm.reset();
  }
});

// Cek langsung saat pengguna meninggalkan kolom
for (const id in rules) {
  document.getElementById(id).addEventListener('blur', function () {
    validateField(id);
  });
}