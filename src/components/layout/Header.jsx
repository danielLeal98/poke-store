import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { useCart } from '../../features/cart/CartContext';
import { logoSrc, pokeballSrc } from '../../shared/constants/pokemonTypes';
import { clearCatalogCache } from '../../services/pokeapi';
import './header.css';

const Bar = styled.header`
  background: ${(props) => props.$surface};
  padding: 15px 0;
  text-align: center;
  border-bottom: 1px solid #222;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 2;
`;

const BallButton = styled.button`
  position: relative;
  border: 0;
  background: transparent;
  cursor: pointer;
  padding: 0;
`;

export function Header({ type, query, onSearch }) {
  const { count, openCart, clearCart } = useCart();

  function goHome() {
    clearCatalogCache();
    clearCart();
  }

  return (
    <Bar $surface={type.surface}>
      <div className="subHeader">
        <div className="divType">
          <img className="imgType" src={type.badgeSrc} alt={type.label} />
        </div>
        <div className="divLogo">
          <Link to="/" onClick={goHome}>
            <img className="imgLogo" src={logoSrc} alt="PokeStore" />
          </Link>
        </div>
        <div className="divInput">
          <input
            type="search"
            className="inputSearch"
            placeholder="Busque aqui seu produto"
            value={query}
            onChange={(event) => onSearch(event.target.value)}
          />
        </div>
        <BallButton className="divPokebola" onClick={openCart} aria-label="Abrir carrinho">
          <small className="qtdBall">{count}</small>
          <img className="pokeballCart" src={pokeballSrc} alt="" />
        </BallButton>
      </div>
    </Bar>
  );
}
