import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Chamado } from "../../models/Chamado";

function AlterarChamado() {
    const [descricao, setDescricao] = useState("");
    const [status, setStatus] = useState("");
    const {id} = useParams();


    useEffect(() => {
        buscarChamadoAPI(Number(id));
    }, []);

    async function buscarChamadoAPI(id: number) {
        try {
            const resposta = await axios.get<Chamado>(`http://localhost:5167/api/livro/buscar/${id}`);
            setNome(resposta.data.nome);
            setAutor(resposta.data.autor);
        } catch (erro: any) {
            console.error('Erro ao buscar livro:', erro.response?.data ?? erro.message);
        }
    }

    function submeterLivro(e: any) {
        e.preventDefault();
        enviarLivroAPI();
    }

    async function enviarLivroAPI() {
        const livro: Livro = {
            id: Number(id),
            nome: nome,
            autor: autor
        };
        try {
            const resposta = await axios.put(`http://localhost:5167/api/livro/alterar/${id}`, livro);
            console.log('Livro alterado com sucesso:', resposta.data);
        } catch (erro: any) {
            console.error('Erro ao alterar livro:', erro.response?.data ?? erro.message);
        }
    }

    return (
        <div>
            <form onSubmit={submeterLivro}>
                <h1>Alterar Livro</h1>
                <div>
                    <label>Nome: </label>
                    <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
                </div>
                <div>
                    <label>Autor: </label>
                    <input type="text" value={autor} onChange={(e) => setAutor(e.target.value)} required />
                </div>
                <button type="submit">Salvar</button>
            </form>
        </div>
    );
}

export default AlterarChamado;