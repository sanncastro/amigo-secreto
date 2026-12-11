const presentes = [
  {
    nome: "Camiseta polo",
    imagem: "polo",
    descricao: "Uma polo discreta para usar no trabalho.",
    detalhes: ["Tamanho M", "Preferencialmente lisa", "Cores preferidas: preto, branco e azul escuro"],
  },
  {
    nome: "Camiseta básica",
    imagem: "camiseta",
    descricao: "Uma camiseta simples para o dia a dia no trabalho.",
    detalhes: ["Tamanho M", "Preferencialmente lisa, sem estampas grandes", "Cores preferidas: preto, branco e azul escuro"],
  },
  {
    nome: "Quadro decorativo",
    imagem: "quadro",
    descricao: "Um quadro para decorar com um tema que eu curto.",
    detalhes: ["Carros ou motos", "Carros esportivos, automobilismo ou motociclismo"],
  },
  {
    nome: "Mouse pad grande",
    imagem: "mouse-pad",
    referencia: "https://br.shp.ee/eACU9CGX",
    descricao: "Um modelo estendido que acomode o teclado e o mouse.",
    detalhes: ["Preferencialmente preto, mas estampados também valem", "Cerca de 90 × 40 cm, com medida flexível"],
  },
  {
    nome: "Hub USB-C com HDMI",
    imagem: "hub",
    referencia: "https://br.shp.ee/vziGRAj7",
    descricao: "Para usar o Samsung DeX do Galaxy S25 Ultra em um monitor ou TV.",
    detalhes: [
      "Precisa transmitir vídeo pela saída HDMI",
      "Confirme com o vendedor se o hub funciona com DeX no Galaxy S25 Ultra.",
      "De preferência com USB-A e entrada USB-C para carregamento",
    ],
  },
  {
    nome: "Kit de limpeza automotiva",
    imagem: "limpeza",
    descricao: "Produtos ou acessórios para cuidar do carro ou da moto.",
    detalhes: ["Pode incluir shampoo automotivo, microfibra ou pincéis de detalhamento"],
  },
  {
    nome: "Lanterna de cabeça",
    imagem: "lanterna",
    referencia: "https://br.shp.ee/nxbF6aWe",
    descricao: "Para iluminar a manutenção do carro ou da moto com as mãos livres.",
    detalhes: ["Preferencialmente recarregável"],
  },
];

const lista = document.querySelector("#presentes");
const modelo = document.querySelector("#cartao");

for (const presente of presentes) {
  const cartao = modelo.content.cloneNode(true);
  cartao.querySelector("img").src = `assets/images/${presente.imagem}.webp`;
  cartao.querySelector("h3").textContent = presente.nome;
  cartao.querySelector(".description").textContent = presente.descricao;

  const detalhes = cartao.querySelector(".features");
  for (const detalhe of presente.detalhes) {
    const item = document.createElement("li");
    item.textContent = detalhe;
    detalhes.append(item);
  }

  if (presente.referencia) {
    const link = document.createElement("a");
    link.className = "reference";
    link.href = presente.referencia;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", `Ver referência na Shopee para ${presente.nome} (nova aba)`);
    link.textContent = "Ver referência na Shopee";

    const seta = document.createElement("span");
    seta.textContent = "↗";
    seta.setAttribute("aria-hidden", "true");
    link.append(seta);
    cartao.querySelector(".card-content").append(link);
  }

  lista.append(cartao);
}
