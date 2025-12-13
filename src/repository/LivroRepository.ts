import { Livro } from "../model/Livro";

export interface LivroRepository {

	procurarPorNumero(numero: number): void;
	listarTodas(): void;
	cadastrar(livro: Livro): void;
	atualizar(livro: Livro): void;
	deletar(numero: number): void;
	
}
