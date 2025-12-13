import { Livro } from '../model/Livro';
import { LivroRepository } from '../repository/LivroRepository';

export class LivroController implements LivroRepository {

    private listaLivros: Array<Livro> = new Array<Livro>();
    id: number = 0

    procurarPorNumero(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);

        if (buscaConta != null) {
            buscaConta.visualizar();
        } else {
            console.log("Livro de número " + numero + " não encontrado!");
        }
    }

    listarTodas(): void {
        for (let livro of this.listaLivros){
            livro.visualizar();
        }
    }

    cadastrar(livro: Livro): void {
        this.listaLivros.push(livro);
        console.log("Livro numero " + livro.id + " cadastrado com sucesso!");
    }

    atualizar(livro: Livro): void {
        let buscaConta = this.buscarNoArray(livro.id);

        if (buscaConta != null) {
            this.listaLivros[this.listaLivros.indexOf(buscaConta)] = livro;
            console.log("Livro de número " + livro.id + " atualizado com sucesso!");
        } else {
            console.log("Livro de número " + livro.id + " não encontrado!");
        }
    }

    deletar(numero: number): void {
        let buscaConta = this.buscarNoArray(numero);

        if (buscaConta != null) {
            this.listaLivros.splice(this.listaLivros.indexOf(buscaConta), 1);
            console.log("Livro de número " + numero + " excluído com sucesso!");

        } else {
            console.log("Livro de número " + numero + " não encontrado!");
        }

    }

    
    public gerarID(): number {
        return ++this.id;
    
    }

    public buscarNoArray(id: number): Livro | null {

        for (let livro of this.listaLivros) {
            if (livro.id === id) {
                return livro;
            }
        }
        return null;

}
}

  