import styled from 'styled-components';
import { toast } from 'react-toastify';
import { useCart } from './CartContext';
import { confirmPurchase } from '../checkout/confirmPurchase';
import { formatCurrency, formatName } from '../../shared/utils/format';
import { useNavigate } from 'react-router-dom';
import { fallbackPokemonSrc, pokeballSrc } from '../../shared/constants/pokemonTypes';

const Fab = styled.button`
  position: fixed;
  right: 16px;
  bottom: 96px;
  z-index: 5;
  width: 70px;
  height: 70px;
  border: none;
  border-radius: 50%;
  background: ${(props) => props.$accent};
  cursor: pointer;
`;

const Badge = styled.small`
  color: #222;
  background: yellow;
  border: 1px solid #222;
  position: absolute;
  border-radius: 999px;
  height: 1.4rem;
  width: 1.4rem;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 700;
  bottom: 8px;
  right: 8px;
`;

const Backdrop = styled.button`
  position: fixed;
  inset: 0;
  z-index: 20;
  border: 0;
  background: rgba(0, 0, 0, 0.35);
  cursor: pointer;
`;

const Panel = styled.aside`
  position: fixed;
  top: 0;
  right: 0;
  z-index: 21;
  width: min(370px, 100vw);
  height: 100vh;
  background: #fff;
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 24px rgba(0, 0, 0, 0.18);
`;

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 12px 0 168px;
  overflow: auto;
  flex: 1;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid #e6e6e6;

  img {
    width: 60px;
    height: 60px;
    object-fit: contain;
  }

  strong {
    display: block;
    text-transform: capitalize;
  }

  span {
    color: #444;
    font-size: 14px;
  }
`;

const Qty = styled.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;

  button {
    width: 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid #ccc;
    background: #fff;
    cursor: pointer;
  }
`;

const Summary = styled.footer`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--grey-light);
`;

const SummaryTitle = styled.div`
  background: ${(props) => props.$accent};
  color: var(--primary);
  text-align: center;
  padding: 16px;
  font-size: 18px;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px 16px;
  font-weight: 700;
`;

const CheckoutButton = styled.button`
  width: 100%;
  height: 72px;
  border: 0;
  background: ${(props) => props.$accent};
  color: var(--primary);
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    filter: saturate(150%);
  }
`;

export function CartDrawer({ accent }) {
  const navigate = useNavigate();
  const {
    items,
    total,
    count,
    isOpen,
    openCart,
    closeCart,
    increase,
    decrease,
    clearCart,
  } = useCart();

  function changeQuantity(name, delta) {
    if (delta > 0) {
      increase(name);
      toast.success('Pokémon adicionado!');
      return;
    }
    decrease(name);
    toast.error('Pokémon removido!');
  }

  function finishPurchase() {
    closeCart();
    confirmPurchase({
      total,
      onSuccess() {
        clearCart();
        navigate('/');
      },
    });
  }

  return (
    <>
      <Fab $accent={accent} onClick={openCart} aria-label="Abrir carrinho">
        <Badge>{count}</Badge>
        <img src={pokeballSrc} alt="" width="46" height="46" />
      </Fab>
      {isOpen && (
        <>
          <Backdrop aria-label="Fechar carrinho" onClick={closeCart} />
          <Panel>
            <List>
              {items.length === 0 && (
                <Item>Seu carrinho ainda está vazio.</Item>
              )}
              {items.map((pokemon) => (
                <Item key={pokemon.id || pokemon.name}>
                  <img
                    src={pokemon.image}
                    alt={pokemon.name}
                    onError={(event) => {
                      event.currentTarget.src = fallbackPokemonSrc;
                    }}
                  />
                  <div>
                    <strong>{formatName(pokemon.name)}</strong>
                    <span>
                      {formatCurrency(pokemon.price * pokemon.quantity)}
                    </span>
                  </div>
                  <Qty>
                    <button
                      type="button"
                      onClick={() => changeQuantity(pokemon.name, -1)}
                      aria-label={`Remover ${pokemon.name}`}
                    >
                      −
                    </button>
                    {pokemon.quantity}
                    <button
                      type="button"
                      onClick={() => changeQuantity(pokemon.name, 1)}
                      aria-label={`Adicionar ${pokemon.name}`}
                    >
                      +
                    </button>
                  </Qty>
                </Item>
              ))}
            </List>
            <Summary>
              <SummaryTitle $accent={accent}>
                Resumo do Carrinho: {count}
              </SummaryTitle>
              <TotalRow>
                <span>Valor Total</span>
                <span>{formatCurrency(total)}</span>
              </TotalRow>
              <CheckoutButton $accent={accent} onClick={finishPurchase}>
                Finalizar Compra
              </CheckoutButton>
            </Summary>
          </Panel>
        </>
      )}
    </>
  );
}
