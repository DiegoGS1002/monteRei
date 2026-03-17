function showTab(tab) {
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });
  document.querySelectorAll('.tab-content').forEach(function(content) {
    content.classList.add('hidden');
  });
  document.getElementById('tab-' + tab).classList.remove('hidden');
  event.target.classList.add('active');
}

function cadastrarUsuario(username, password) {
  localStorage.setItem('user_' + username, password);
}

function verificarUsuario(username, password) {
  var storedPassword = localStorage.getItem('user_' + username);
  return storedPassword !== null && storedPassword === password;
}

document.getElementById('cadastroForm').addEventListener('submit', function(event) {
  event.preventDefault();
  var username = document.getElementById('username').value.trim();
  var password = document.getElementById('password').value;
  var statusEl = document.getElementById('cadastroStatus');

  if (username.length < 3) {
    statusEl.textContent = 'Usuário deve ter ao menos 3 caracteres.';
    statusEl.className = 'status-msg error';
    return;
  }
  if (password.length < 4) {
    statusEl.textContent = 'Senha deve ter ao menos 4 caracteres.';
    statusEl.className = 'status-msg error';
    return;
  }

  cadastrarUsuario(username, password);
  statusEl.textContent = 'Cadastro realizado com sucesso!';
  statusEl.className = 'status-msg success';
  document.getElementById('cadastroForm').reset();
});

document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault();
  var username = document.getElementById('loginUsername').value.trim();
  var password = document.getElementById('loginPassword').value;
  var statusEl = document.getElementById('loginStatus');

  if (verificarUsuario(username, password)) {
    statusEl.textContent = 'Login bem-sucedido! Redirecionando...';
    statusEl.className = 'status-msg success';
    setTimeout(function() {
      window.location.href = '../projeto loja MR/site.html';
    }, 1500);
  } else {
    statusEl.textContent = 'Usuário ou senha inválidos. Tente novamente.';
    statusEl.className = 'status-msg error';
  }
});
