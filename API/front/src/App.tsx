import React from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import CadastrarLivros from './components/CadastrarChamado';
import AlterarLivro from './components/AlterarChamado';

function App()
{
  return (
     <BrowserRouter>
            <div className="App">
                <nav>
                    <ul>
                        <li>
                            <Link to="/">Cadastro de Chamado</Link>
                        </li>
                        <li>
                            <Link to="/chamado/cadastro">Cadastro de Chamado</Link>
                        </li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/chamado/cadastro" element={<CadastrarChamado />} />
                    <Route path="/chamado/alterar/:id" element={<AlterarChamado />} />
                </Routes>
            </div>
        </BrowserRouter>
  );
}

export default App;