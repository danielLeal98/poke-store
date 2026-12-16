import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';

const Page = styled.main`
  min-height: 100vh;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 24px;

  a {
    display: inline-block;
    margin-top: 16px;
    padding: 10px 16px;
    border-radius: 8px;
    background: #222;
    color: white;
  }
`;

export function NotFoundPage() {
  useDocumentTitle('PokeStore');

  return (
    <Page>
      <div>
        <h1>Página não encontrada</h1>
        <p>Esse tipo de Pokémon ainda não tem uma loja.</p>
        <Link to="/">Voltar para a home</Link>
      </div>
    </Page>
  );
}
