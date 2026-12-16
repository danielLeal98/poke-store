import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { logoSrc, POKEMON_TYPES } from '../../shared/constants/pokemonTypes';
import { useDocumentTitle } from '../../shared/hooks/useDocumentTitle';

const Page = styled.main`
  min-height: 100vh;
`;

const LogoWrap = styled.div`
  display: flex;
  justify-content: center;
  margin: 20px;

  img {
    max-width: 100%;
    height: auto;
  }

  @media (max-width: 800px) {
    img {
      width: 50%;
    }
  }
`;

const Cards = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
`;

const TypeCard = styled.article`
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 220px;
  max-width: 220px;
  margin: 10px;
  border: 1px solid ${(props) => props.$color};
  border-radius: 10px;
  overflow: hidden;
  background: ${(props) => props.$color};

  img {
    height: 150px;
    margin: 10px;
  }

  img:nth-of-type(2) {
    height: 50px;
  }
`;

export function HomePage() {
  useDocumentTitle('PokeStore');

  return (
    <Page>
      <LogoWrap>
        <img src={logoSrc} alt="Logo PokeStore" />
      </LogoWrap>
      <Cards>
        {POKEMON_TYPES.map((type) => (
          <Link key={type.slug} to={`/${type.slug}`}>
            <TypeCard $color={type.surface}>
              <img src={type.mascotSrc} alt="" />
              <img src={type.badgeSrc} alt={type.label} />
            </TypeCard>
          </Link>
        ))}
      </Cards>
    </Page>
  );
}
