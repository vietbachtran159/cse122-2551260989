const form = document.querySelector('#frmClb');
const result = document.querySelector('#ketQua');
const hideResult = () => result.classList.add('d-none');

form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const name = form.querySelector('#hoTen').value.trim();
  const code = form.querySelector('#maSv').value.trim();
  const group = form.querySelector('#lop').value;
  const skill = form.elements.kn.value;
  result.textContent = `Đăng ký thành công: ${name} (${code} - ${group}) | Kỹ năng: ${skill}`;
  result.classList.remove('d-none');
});
form.addEventListener('input', hideResult);
form.addEventListener('reset', hideResult);
