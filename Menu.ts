import readlinesync = require("readline-sync");
import { Livro } from "./src/model/Livro";
import { LivroDigital } from "./src/model/LivroDigital";
import { LivroFisico } from "./src/model/LivroFisico";
import { LivroController } from "./src/controller/LivroController";

export function main() {

    let livros: LivroController = new LivroController();
    
    // variaveis
    let opcao, id, tipo, preco, tamanhoArquivo, peso: number; 
    let genero, titulo : string;
    const tiposLivro = ["Livro Digital", "Livro Físico"];

   
    console.log("\nCriar Contas\n");

    let ld1: LivroDigital = new LivroDigital(livros.gerarID(), "O Pequeno Principe", 1, "Fantasia", 15.00, 20);
    livros.cadastrar(ld1);

    let ld2: LivroDigital = new LivroDigital(livros.gerarID(),"Romeu e Julieta", 1, "Romance", 20.00, 20);
    livros.cadastrar(ld2);

    let lf1: LivroFisico = new LivroFisico(livros.gerarID(), "Capitães da Areia", 2, "Drama", 40.00, 200);
    livros.cadastrar(lf1);

    let lf2: LivroFisico = new LivroFisico (livros.gerarID(), "As Crônicas de Nárnia", 2, "Fantasia", 50.00, 300);
    livros.cadastrar(lf2);

    livros.listarTodas();



    while (true) {

        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("               ESTANTE LITERÁRIA - MILALÊ            ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Criar Livro                          ");
        console.log("            2 - Listar todos os Livros               ");
        console.log("            3 - Buscar Livro por ID                  ");
        console.log("            4 - Atualizar Livro                      ");
        console.log("            5 - Apagar Livro                         ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");

        if (opcao == 6) {
            console.log("\nEstante Literária - Um mundo literário ao seu alcance. Volte sempre!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {
            case 1:
                console.log("\n\nCriar Livro\n\n");

                console.log("Entre com o Título do Livro: ");
                titulo = readlinesync.question();

                console.log("Digite o tipo de Livro: ");
                tipo = readlinesync.keyInSelect(tiposLivro, "", { cancel: false }) + 1;

                console.log("Entre com o Gênero do Livro: ");
                genero = readlinesync.question();

                console.log("Entre com o Preço do Livro: ");
                preco = readlinesync.questionFloat();

                switch (tipo) {
                    case 1:
                        console.log("Entre com o Tamanho do Arquivo (em MB): ");
                        tamanhoArquivo = readlinesync.questionInt();
                        livros.cadastrar(
                            new LivroDigital(livros.gerarID(), titulo, tipo, genero, preco, tamanhoArquivo));
                break;

                    case 2:
                        console.log("Entre com o Peso do Livro (em gramas): ");
                        peso = readlinesync.questionInt();
                        livros.cadastrar (
                            new LivroFisico(livros.gerarID(), titulo, tipo, genero, preco, peso));
                break;
       }

             readlinesync.question('Pressione Enter para continuar...');
             console.log('Continuando...');
       break;

            case 2:
                console.log("\n\nListar todos os Livros\n\n");

                livros.listarTodas();

                break;

            case 3:
                console.log("\n\nBuscar Livro por ID\n\n");
                console.log("Entre com o ID do Livro: ");
                id = readlinesync.questionInt();
                livros.procurarPorNumero(id);

            readlinesync.question('Pressione Enter para continuar...');
            console.log('Continuando...');
                break;

            case 4:
                console.log("\n\nAtualizar Livro\n\n");
                console.log("Entre com o ID do Livro: ");
                id = readlinesync.questionInt();

                let livro = livros.buscarNoArray(id);

                if (livro != null) {

                    console.log("Entre com o novo Título do Livro: ");
                    titulo = readlinesync.question();

                    tipo = livro.tipo;

                    console.log("Entre com o novo Gênero do Livro: ");
                    genero = readlinesync.question();   

                    console.log("Entre com o novo Preço do Livro: ");
                    preco = readlinesync.questionFloat();   

                    switch (tipo) {
                        case 1:
                            console.log("Entre com o novo Tamanho do Arquivo (em MB): ");
                            tamanhoArquivo = readlinesync.questionInt();
                            livros.atualizar(
                                new LivroDigital(id, titulo, tipo, genero, preco, tamanhoArquivo));
                        break;

                        case 2:
                            console.log("Entre com o novo Peso do Livro (em gramas): ");
                            peso = readlinesync.questionInt();
                            livros.atualizar (
                                new LivroFisico(id, titulo, tipo, genero, preco, peso));
                        break;
                   }            
                
            readlinesync.question('Pressione Enter para continuar...');
            console.log('Continuando...');

            break;
                }

                break;

            case 5:
                console.log("\n\nApagar Livro\n\n");

                console.log("Entre com o ID do Livro: ");
                id = readlinesync.questionInt();
                livros.deletar(id);


            readlinesync.question('Pressione Enter para continuar...');
            console.log('Continuando...');  
                break;

            default:
                console.log("\nOpção Inválida!\n");

                break;
        }
    }

}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Milena Guerra");
    console.log("Generation Brasil - milenaoguerra5@gmail.com");
    console.log("github.com/milenaaguerra");
    console.log("*****************************************************");
}

main();