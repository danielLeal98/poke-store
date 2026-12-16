import styled from 'styled-components';
import { toast } from 'react-toastify';
import { useCart } from '../cart/CartContext';
import { showPokemonDetails } from './showPokemonDetails';
import { formatCurrency } from '../../shared/utils/format';
import { captureBallSrc } from '../../shared/constants/pokemonTypes';
import { Spinner } from '../../components/ui/Spinner';

const CatalogContainer = styled.section`
  flex: 1;
  padding: 110px 0 110px;
  text-align: center;

  @media (max-width: 1024px) {
    padding-top: 160px;
  }
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
`;

const Card = styled.article`
  display: inline-block;
  border-radius: 12px;
  margin: 10px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  background: #f2f2f2;
  overflow: hidden;

  img.pokemon {
    width: 100px;
    height: 100px;
    cursor: pointer;
    transition: transform 0.2s ease;
  }

  img.pokemon:hover {
    transform: scale(1.2);
  }

  p {
    margin: 0 10px;
  }

  p::first-letter {
    text-transform: capitalize;
  }

  strong {
    display: flex;
    justify-content: center;
    margin: 10px;
    color: black;
    font-size: 16px;
  }
`;

const CaptureButton = styled.button`
  border: 0;
  height: 50px;
  width: 100%;
  background: ${(props) => props.$accent};
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  &:hover {
    filter: saturate(150%);
  }

  img {
    width: 25px;
    height: 25px;
  }
`;

const Message = styled.p`
  width: 100%;
  margin-top: 40px;
  color: #333;
`;

export function CatalogGrid({
  pokemons,
  isLoading,
  error,
  accent,
  accentValue,
}) {
  const { addPokemon } = useCart();

  function capture(event, pokemon) {
    event.stopPropagation();
    addPokemon(pokemon);
    toast.success('Pokemon adicionado!');
  }

  return (
    <CatalogContainer>
      {isLoading && <Spinner $accent={accent} />}
      {error && <Message>{error}</Message>}
      {!isLoading && !error && pokemons.length === 0 && (
        <Message>Nenhum Pokémon encontrado.</Message>
      )}
      {!isLoading && !error && (
        <Grid>
          {pokemons.map((pokemon) => (
            <Card
              key={pokemon.id}
              onClick={() => showPokemonDetails(pokemon, accentValue)}
            >
              <img
                className="pokemon"
                src={pokemon.image}
                alt={pokemon.name}
                onError={(event) => {
                  event.currentTarget.src = pokemon.sprite;
                }}
              />
              <p>
                {pokemon.name}
                <strong>{formatCurrency(pokemon.price)}</strong>
              </p>
              <CaptureButton
                $accent={accent}
                onClick={(event) => capture(event, pokemon)}
              >
                Capturar
                <img src={captureBallSrc} alt="" />
              </CaptureButton>
            </Card>
          ))}
        </Grid>
      )}
    </CatalogContainer>
  );
}
