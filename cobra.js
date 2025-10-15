class Cobra {
    constructor() {
    // define os atributos
    this.tamanho = 20;
    this.x = 200;
    this.y = 200;
    this.corpo = [];
    this.direcao = 'RIGHT';
    // Inicializa a cobra com 3 segmentos
    for (let i = 0; i < 3; i++) {
    cobraX.push(200 - i * tamanho);
    cobraY.push(200);
    }
    // Inicializa a cobra com 3 segmentos
    for (let i = 0; i < 3; i++) {
        this.corpo.push({
            x: this.x - i * this.tamanho,
            y: this.y
        });
    }
    }
}