/**
 * 3️⃣ Escrevendo as classes de um Jogo
 * Requisitos: Variáveis, Operadores, Laços de repetição, Estruturas de decisões, Funções, Classes e Objetos
 */

// CLASSE: Representação genérica de um herói
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    // MÉTODO: Realiza o ataque baseado no tipo do herói
    atacar() {
        let ataque = "";

        // ESTRUTURA DE DECISÃO: Define o tipo de ataque
        switch (this.tipo.toLowerCase()) {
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
                ataque = "um ataque genérico";
        }

        // SAÍDA: Exibe a mensagem formatada
        console.log(`o ${this.tipo} atacou usando ${ataque}`);
    }
}

// VARIÁVEIS E LAÇO DE REPETIÇÃO: Criando uma jornada com vários heróis
const jornada = [
    new Heroi("Gandalf", 1000, "mago"),
    new Heroi("Arthur", 35, "guerreiro"),
    new Heroi("Shaolin", 25, "monge"),
    new Heroi("Hattori", 30, "ninja")
];

// Percorrendo os objetos criados e chamando o método atacar
for (let heroi of jornada) {
    heroi.atacar();
}

