export abstract class Livro {

    private _id: number;
    private _titulo: string;
    private _tipo: number;
    private _genero: string;
    private _preco: number;

    constructor(id: number, titulo: string, tipo: number, genero: string, preco: number) {
        this._id = id;
        this._titulo = titulo;
        this._tipo = tipo;
        this._genero = genero;
        this._preco = preco;
    }

    public get id() {
        return this._id;
    }

    public set id(id: number) {
        this._id = id;
    }

    public get titulo() {
        return this._titulo;
    }

    public set titulo(titulo: string) {
        this._titulo = titulo;
    }

    public get tipo() {
        return this._tipo;
    }

    public set tipo(tipo: number) {
        this._tipo = tipo;
    }

    public get genero() {
        return this._genero;
    }

    public set genero(genero: string) {
        this._genero = genero;
    }

    public get preco() {
        return this._preco;
    }

    public set preco(preco: number) {
        this._preco = preco;
    }

   
    public visualizar(): void {

        let tipo: string = "";

        switch (this._tipo) {
            case 1:
                tipo = "Livro Digital";
                break;
            case 2:
                tipo = "Livro Físico";
                break;
        }
        console.log("\n\n*****************************************************");
        console.log("Dados da Conta:");
        console.log("*****************************************************");
        console.log("ID do livro: " + this._id);
        console.log("Titulo: " + this._titulo);
        console.log("Tipo do livro: " + tipo);
        console.log("Genero: " + this._genero);
        console.log("Preço: " + this._preco.toFixed(2));

    }

}