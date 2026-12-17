const loginForm = document.getElementById('loginForm');
const loginPage = document.getElementById('loginPage');
const dashboardPage = document.getElementById('dashboardPage');
const passwordInput = document.getElementById('password');
const errorMsg = document.getElementById('errorMsg');

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (passwordInput.value === 'luxzy77') {
    errorMsg.textContent = '';
    loginPage.classList.add('hidden');
    dashboardPage.classList.remove('hidden');
  } else {
    errorMsg.textContent = 'Password salah. Silakan coba lagi.';
    passwordInput.select();
  }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
  dashboardPage.classList.add('hidden');
  loginPage.classList.remove('hidden');
  passwordInput.value = '';
});

document.getElementById('vipAccess').addEventListener('click', () => {
  loginPage.classList.add('hidden');
  dashboardPage.classList.remove('hidden');
  showTab('vip');
});

function showTab(name) {
  document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.add('hidden'));
  document.getElementById('tab-' + name).classList.remove('hidden');
  document.querySelectorAll('.nav-item').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === name));
}

document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => showTab(btn.dataset.tab));
});

document.querySelectorAll('.toggle-row input').forEach(input => {
  input.addEventListener('change', () => {
    input.closest('.toggle-row').querySelector('small').textContent = input.checked ? 'ON' : 'OFF';
  });
});

const ranges = document.querySelectorAll('.range-row input');
ranges.forEach((range, index) => {
  range.addEventListener('input', () => {
    const value = Number(range.value);
    if (index === 0) {
      document.getElementById('colorValue').textContent = value;
      document.getElementById('colorValue2').textContent = value.toFixed(2);
    } else {
      document.getElementById('configValue').textContent = value;
      document.getElementById('configValue2').textContent = value.toFixed(2);
    }
  });
});

document.getElementById('channelLink').addEventListener('click', event => event.preventDefault());
