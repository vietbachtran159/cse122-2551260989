const result = document.querySelector('output');
document.querySelectorAll('.plan').forEach(plan => {
  plan.querySelector('button').addEventListener('click', () => {
    result.textContent = 'Bạn đã chọn gói ' + plan.querySelector('h2').textContent + '.';
  });
});
