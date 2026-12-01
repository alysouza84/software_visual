import { useState } from "react";
import { Chamado } from "../../models/Chamado.cs"
import axios from "axios";

function CadastrarChamado() {
    const [descricao, setDescricao] = useState('');
    const [status, setStatus] = useState('');

    function submeterChamado(e: any){
        e.preventDefault();
        enviarChamadoAPI();
    }


    async function enviarChamadoAPI()
    {
        const chamado: Chamado = {
            descricao: descricao,
            status: status
        };
        try {
            const resposta = await axios.post('POST http://localhost:5000/api/chamado/cadastrar', chamado);
            console.log('Livro cadastrado com sucesso:',(resposta).data);
        } catch (erro: any) {
            console.error('Erro ao cadastrar livro:', erro.response?.data ?? erro.message);
        }
    }
    
    return(
        <div>
            <h1>Cadastro de Livros</h1>
            <form onSubmit={enviarChamadoAPI}>
                <h1>Cadastrar Livro</h1>
                <div>
                    <label>Descrição: </label>
                    <input type="text" onChange={(e) => setDescricao(e.currentTarget.value)}  required />
                </div>
                <div>
                    <label>Status: </label>
                    <input type="text" onChange={(e) => setStatus(e.currentTarget.value)} required />
                </div>
                <button type="submit">Cadastrar</button>
            </form>
        </div>
    );
}

export default CadastrarChamado;