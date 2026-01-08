const projetosPorPais = {
  "Dinamarca": {
    categoria: "tecnologia",
    descricao: "Desenvolvimento de jogos e simulações para pesquisa médica e reabilitação.",
    quantidadeProfissionais: 2
  },
  "Polônia": {
    categoria: "medicina_veterinaria",
    descricao: "Pesquisa sobre conservação animal e reabilitação de espécies e pesquisa zoonótica.",
    quantidadeProfissionais: 3
  },
  "Irlanda": {
    categoria: "arte",
    descricao: "Ilustração médica e científica na comunicação de pesquisas inovadoras para preservação e representação cultural ao redor do mundo.",
    quantidadeProfissionais: 2
  },
  "Inglaterra": {
    categoria: "esportes",
    descricao: "Projetos esportivos e de ginástica para atletas olímpicos.",
    quantidadeProfissionais: 4
  },
  "Japão": {
    categoria: "tecnologia",
    descricao: "Inovação em marketing digital e meditação no ambiente de trabalho.",
    quantidadeProfissionais: 5
  },
  "Escócia": {
    categoria: "tecnologia",
    descricao: "Cibersegurança e engenharia de software.",
    quantidadeProfissionais: 3
  },
  "Portugal": {
    categoria: "tecnologia",
    descricao: "Robótica, Cibersegurança e engenharia de software.",
    quantidadeProfissionais: 1
  },
  "Espanha": {
    categoria: "arte",
    descricao: "Arte contemporânea se funde com a ciência para impactos emocionais de curas e regeneração.",
    quantidadeProfissionais: 3
  }
};

// === EVENTO DOS MARCADORES ===
document.querySelectorAll('.marcador').forEach(marcador => {
  marcador.addEventListener('click', (event) => {
    const pais = marcador.dataset.pais;
    abrirPopup(pais, event);
  });
});

// === FUNÇÃO PARA ABRIR POPUP ===
function abrirPopup(pais, event) {
  const popup = document.getElementById('info-pais');
  const nomePais = document.getElementById('pais-nome');
  const infoPais = document.getElementById('pais-info');

  const dados = projetosPorPais[pais];

  nomePais.innerText = pais;

  if (dados) {
    infoPais.innerHTML = `
      <p><strong>Projeto:</strong> ${dados.descricao}</p>
      <p><strong>Profissionais:</strong> ${dados.quantidadeProfissionais}</p>
    `;
  } else {
    infoPais.innerHTML = '<p>Sem dados disponíveis.</p>';
  }

  // === POSICIONAR O POPUP PRÓXIMO DO CLIQUE ===
  const x = event.pageX;
  const y = event.pageY;

  popup.style.top = '50%'; // Abaixo do clique
  popup.style.left = '50%'; // Um pouco à direita do clique
   popup.style.transform = 'translate(-50%, -50%)';

  popup.style.display = 'block';
}

// === FECHAR POPUP ===
function fecharPopup() {
  document.getElementById('info-pais').style.display = 'none';
}

// === FILTRO POR CATEGORIA ===
document.querySelectorAll('#filtros button').forEach(botao => {
  botao.addEventListener('click', () => {
    const filtro = botao.dataset.filtro;
    aplicarFiltro(filtro);
  });
});

function aplicarFiltro(categoria) {
  document.querySelectorAll('.marcador').forEach(marcador => {
    const categoriaMarcador = marcador.classList[1]; // Ex.: 'tecnologia'
    if (categoria === 'todos' || categoria === categoriaMarcador) {
      marcador.style.display = 'block';
    } else {
      marcador.style.display = 'none';
    }
  });
}