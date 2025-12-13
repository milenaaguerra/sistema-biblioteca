import { Livro } from "./Livro";

export class LivroFisico extends Livro {

    private _peso: number;

    constructor(id: number, titulo: string, tipo: number, genero: string, 
        preco: number, peso: number) {
        super(id, titulo, tipo, genero, preco);
        this._peso = peso;
    }
    public get peso() {
        return this._peso;
    }

    public set peso(peso: number) {
        this._peso = peso;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Peso do livro em gramas: " + this._peso);
    }

}