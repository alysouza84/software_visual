import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import CadastrarLivros from './components/Chamado/CadastrarChamado';
import AlterarLivro from './components/livro/AlterarChamado';

function App()
{
  return (
     <BrowserRouter>
            <div className="App">
                <nav>
                    <ul>
                        <li>
                            <Link to="/">Lista de Livros</Link>
                        </li>
                        <li>
                            <Link to="/livro/cadastro">Cadastro de Livro</Link>
                        </li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/" element={<ListarLivros />} />
                    <Route path="/livro/cadastro" element={<CadastrarLivros />} />
                    <Route path="/livro/alterar/:id" element={<AlterarLivro />} />
                </Routes>
            </div>
        </BrowserRouter>
  );
}

export default App;