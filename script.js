const togglePassword = document.getElementById('togglePassword');
const password = document.getElementById('password');


togglePassword.textContent = '👁̶';

togglePassword.addEventListener('click', () => {

  const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
  password.setAttribute('type', type);

  togglePassword.textContent = type === 'password' ? '👁̶' : '👁';
});
