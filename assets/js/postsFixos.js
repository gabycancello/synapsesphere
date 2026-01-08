function carregarPostagensFixas() {
  const post1 = publicarPost('NordicExplorer', `
    Se eu pudesse aplicar lógica de desenvolvimento de jogos para curar o câncer, começaria ajustando a dificuldade. O câncer claramente está jogando no modo Hardcore sem permadeath. <br><br>
    
    Imagine um sistema onde as células defeituosas recebem um patch semanal — balanceando o jogo biológico. E se, assim como em jogos, houvesse checkpoints no nosso código genético? <br><br>
    
    Brincadeiras à parte, acredito que a integração entre bioengenharia e simulações computacionais é o futuro da medicina. Modelar cenários, testar milhares de possibilidades sem precisar de ensaios invasivos. A cura do câncer pode não estar apenas nos laboratórios, mas também nos servidores onde rodamos mundos virtuais.
  `);

  adicionarComentario(post1, 'CATastrophy', "Isso me fez pensar no quanto a biologia e a tecnologia podem se complementar.");
  adicionarComentario(post1, 'Kawa-walker', "Simulações são definitivamente o caminho!");
  adicionarComentario(post1, 'Vink', "Uau... isso virou filosofia gamer-biológica agora!");



  const post2 = publicarPost('CATastrophy', `
    Quando cuidamos de uma tartaruga, percebemos como o tempo e a cura têm seu próprio ritmo. Quem sabe aplicando essa lógica à medicina humana, viveríamos com mais consciência e menos ansiedade por soluções imediatas.
  `);

  adicionarComentario(post2, 'NordicExplorer', "Perfeito. Tempo, paciência e adaptação. Isso vale pra tudo, até pra debugar código!");
  adicionarComentario(post2, 'EstrellaDeLaArte', "Essa metáfora é linda. Vou anotar no meu caderno de reflexões.");
  adicionarComentario(post2, 'Vink', "A natureza sempre tem algo a ensinar...");
}

// Carregar após a página inteira ser carregada
window.addEventListener('load', carregarPostagensFixas);