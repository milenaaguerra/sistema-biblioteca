import { Livro } from "./Livro";

export class LivroDigital extends Livro {

    private _tamanhoMB: number;

    constructor(id: number, titulo: string, tipo: number, genero: string, 
        preco: number, tamanhoMB: number) {
        super(id, titulo, tipo, genero, preco);
        this._tamanhoMB = tamanhoMB;
    }
    
    public get tamanhoMB() {
        return this._tamanhoMB;
    }

    public set tamanhoMB(tamanhoMB: number) {
        this._tamanhoMB = tamanhoMB;
    }

    public visualizar(): void {
        super.visualizar();
        console.log("Tamanho do arquivo em MB: " + this._tamanhoMB);
    }

}