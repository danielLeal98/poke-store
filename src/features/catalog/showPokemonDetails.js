import Swal from 'sweetalert2';
import { toast } from 'react-toastify';
import { getPokemonDetails } from '../../services/pokeapi';
import { formatHeight, formatName, formatWeight } from '../../shared/utils/format';

export async function showPokemonDetails(pokemon, accent) {
  try {
    const details = await getPokemonDetails(pokemon.id);
    await Swal.fire({
      title: formatName(pokemon.name),
      html: `<span>${details.description}</span><br><br><i>Altura: ${formatHeight(
        details.height
      )}</i><br><i>Peso: ${formatWeight(details.weight)}</i>`,
      imageUrl: pokemon.sprite || pokemon.image,
      imageWidth: 250,
      imageHeight: 250,
      imageAlt: pokemon.name,
      background: `linear-gradient(${accent}, var(--grey-light))`,
      showCloseButton: true,
      showConfirmButton: false,
    });
  } catch (error) {
    toast.error(error.message);
  }
}
