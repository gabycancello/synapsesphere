// Importando Header
fetch('components/header.html')
  .then(res => res.text())
  .then(data => document.getElementById('header').innerHTML = data);

// Importando Sidebar
fetch('components/sidebar.html')
  .then(res => res.text())
  .then(data => document.getElementById('sidebar').innerHTML = data);

// Importando Main Content + ativar o botão
fetch('components/main-content.html')
  .then(res => res.text())
  .then(data => {
    document.getElementById('main-content').innerHTML = data;

    // Event listener só após carregar
    const btnPublicar = document.getElementById('btn-publicar');
    if (btnPublicar) {
      btnPublicar.addEventListener('click', publicarPost);
    }
  });

// Importando Global Collab
fetch('components/global-collab.html')
  .then(res => res.text())
  .then(data => document.getElementById('global-collab').innerHTML = data);

// Função para publicar post
function publicarPost(usuario = 'Usuário Anônimo', conteudo = null) {
  const texto = conteudo || document.querySelector('textarea').value.trim();

  if (!texto) return alert('Digite algo para publicar.');

  const feed = document.getElementById('feed');
  const post = document.createElement('div');
  post.className = 'postagem';

  post.innerHTML = `
    <strong>${usuario}</strong>
    <p>${texto}</p>

    <div class="reacoes">
      ${criarBotaoReacao('grafico.png', 'Potencializei')}
      ${criarBotaoReacao('catalisei.png', 'Catalisei')}
      ${criarBotaoReacao('conectei.png', 'Conectei')}
      ${criarBotaoReacao('bussola.png', 'Orientar', true)}
    </div>

    <div class="comentarios">
      <!-- Comentários aparecem aqui -->
    </div>
  `;

  feed.prepend(post);

  if (!conteudo) {
    document.querySelector('textarea').value = '';
  }

  return post; // Retorna o elemento post
}


// ----------------------
// 🔥 Botões de Reação
// ----------------------

function criarBotaoReacao(icone, texto, isOrientar = false) {
  if (isOrientar) {
    return `
      <div class="reacao" onclick="orientar(this)">
        <img src="assets/icons/${icone}" alt="${texto}">
        <span>${texto}</span>
      </div>
    `;
  }

  return `
    <div class="reacao" onclick="registrarReacao(this)">
      <img src="assets/icons/${icone}" alt="${texto}">
      <span>${texto}</span> <span class="contador">0</span>
    </div>
  `;
}

function registrarReacao(botao) {
  const contadorSpan = botao.querySelector('.contador');
  let count = parseInt(contadorSpan.textContent) || 0;
  count++;
  contadorSpan.textContent = count;
}


// ----------------------
// 🔥 Função "Orientar"
// ----------------------

function orientar(botao) {
  const comentario = prompt("Digite seu comentário para orientar esta ideia:");
  if (!comentario) return;

  const comentariosDiv = botao.closest('.postagem').querySelector('.comentarios');
  const novoComentario = document.createElement('p');
  novoComentario.innerHTML = `<strong>Você:</strong> ${comentario}`;
  comentariosDiv.appendChild(novoComentario);
}


// ----------------------
// 🔥 Adicionar Comentário Simulado
// ----------------------

function adicionarComentario(postElement, usuario, mensagem) {
  const comentariosDiv = postElement.querySelector('.comentarios');
  const novoComentario = document.createElement('p');
  novoComentario.innerHTML = `<strong>${usuario}:</strong> ${mensagem}`;
  comentariosDiv.appendChild(novoComentario);
}