import Swal from 'sweetalert2';
import { formatCurrency } from '../../shared/utils/format';

export function confirmPurchase({ total, onSuccess }) {
  if (total <= 0) {
    Swal.fire({
      title: 'Oops...',
      text: 'Adicione pelo menos um Pokémon para finalizar a compra!',
      icon: 'error',
      showCancelButton: true,
      cancelButtonText: 'Voltar',
      showConfirmButton: false,
      cancelButtonColor: '#d33',
    });
    return;
  }

  const percent = Math.floor(Math.random() * 9) + 1;
  const cashback = Math.round(total * (percent / 100));

  Swal.fire({
    title: 'Obrigado!',
    text: `Você ganhou de volta: ${formatCurrency(cashback)} (${percent}%)`,
    icon: 'success',
    showCloseButton: true,
    showConfirmButton: false,
    allowOutsideClick: false,
    allowEscapeKey: false,
  }).then((result) => {
    if (result.dismiss === Swal.DismissReason.close) {
      onSuccess();
    }
  });
}
