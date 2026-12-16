class heroi 

{
    constructor (nome, idade, tipo)
    {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
     }


atacar(){
if (this.tipo == "Guerreiro")
    {
    console.log (`O ${this.nome} atacou usando a Katana`);
    }
    else if (this.tipo == "Mago")
    {
        console.log (`O ${this.nome} atacou usando Magia`);
    } 
    else if (this.tipo =="Cavaleiro")
     {
        console.log (`O ${this.nome} atacou usando a Espada`);
    }
    
    }

}

const samurai = new heroi ("Miyamoto", 47, "Guerreiro");
const mago = new heroi ("Malakor", "Imortal", "Mago");
const cavaleiro = new heroi ("Lancelot", 32, "Cavaleiro");

mago.atacar();
