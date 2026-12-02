// Se algo der errado antes de o app aparecer, mostra o motivo em vez de uma tela vazia.
window.addEventListener('error', function (e) {
  var box = document.getElementById('detalhe');
  if (!box) return; // o app já abriu
  var file = e.target && e.target.src;
  box.textContent = file ? 'Não foi possível carregar: ' + file.split('/').pop() : 'Erro: ' + e.message;
  document.getElementById('carregando').className = 'aviso falhou';
}, true);
