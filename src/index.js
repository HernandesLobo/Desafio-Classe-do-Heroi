// Classe que representa um Herói da aventura
class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo.toLowerCase(); // padroniza texto
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque desconhecido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// ---------- EXEMPLOS DE USO ----------

const heroi1 = new Heroi("Arthon", 29, "mago");
const heroi2 = new Heroi("Baldur", 34, "guerreiro");
const heroi3 = new Heroi("Shinzo", 28, "monge");
const heroi4 = new Heroi("Kiro", 22, "ninja");

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();
