import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { logoSrc } from '../../shared/constants/pokemonTypes';
import { clearCatalogCache } from '../../services/pokeapi';
import { useCart } from '../../features/cart/CartContext';

const Bar = styled.footer`
  width: 100%;
  display: flex;
  justify-content: center;
  position: fixed;
  bottom: 0;
  left: 0;
  background: ${(props) => props.$surface};
  z-index: 2;

  img {
    margin: 10px;
    max-height: 5.2em;
    max-width: 5.2em;
  }
`;

export function Footer({ type }) {
  const { clearCart } = useCart();

  return (
    <Bar $surface={type.surface}>
      <Link
        to="/"
        onClick={() => {
          clearCatalogCache();
          clearCart();
        }}
      >
        <img src={logoSrc} alt="PokeStore" />
      </Link>
    </Bar>
  );
}
