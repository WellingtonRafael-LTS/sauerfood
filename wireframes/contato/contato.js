function formatarDataBrasileira(dataIso) {
  if (!dataIso) {
    return '';
  }
  const partes = dataIso.split('-');
  if (partes.length === 3) {
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
  }
  return dataIso;
}

export function initContatoForm() {
  const form = document.getElementById('whatsapp-budget-form');
  if (!form) {
    return;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nome = document.getElementById('nome')?.value.trim() || '';
    const tipo = document.getElementById('tipo')?.value || '';
    const dataIso = document.getElementById('data')?.value || '';
    const dataFormatada = formatarDataBrasileira(dataIso);
    const local = document.getElementById('local')?.value.trim() || '';
    const convidados = document.getElementById('convidados')?.value || '';
    const servicosSelecionados = Array.from(document.querySelectorAll('input[name="servicos"]:checked'))
      .map((checkbox) => checkbox.value);
    const observacoes = document.getElementById('observacoes')?.value.trim() || '';

    const blocos = [
      '*Solicitação de Orçamento — Sauer Food*',
      '',
      nome ? `*Nome:* ${nome}` : '',
      tipo ? `*Tipo de Evento:* ${tipo}` : '',
      dataFormatada ? `*Data Prevista:* ${dataFormatada}` : '',
      local ? `*Local:* ${local}` : '',
      convidados ? `*Convidados:* ${convidados} pessoas` : '',
    ].filter(Boolean);

    if (servicosSelecionados.length > 0) {
      blocos.push('');
      blocos.push('*Serviços de Interesse:*');
      servicosSelecionados.forEach((servico) => {
        blocos.push(`• ${servico}`);
      });
    }

    if (observacoes) {
      blocos.push('');
      blocos.push('*Observações:*');
      blocos.push(observacoes);
    }

    const mensagem = blocos.join('\n');
    const url = `https://wa.me/554598225170?text=${encodeURIComponent(mensagem)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}

export function initStepperButtons() {
  const upBtn = document.querySelector('.stepper-up');
  const downBtn = document.querySelector('.stepper-down');
  const input = document.getElementById('convidados');

  if (!input || !upBtn || !downBtn) {
    return;
  }

  upBtn.addEventListener('click', () => {
    const current = parseInt(input.value, 10) || 0;
    input.value = current + 1;
    input.dispatchEvent(new Event('input'));
  });

  downBtn.addEventListener('click', () => {
    const current = parseInt(input.value, 10) || 0;
    if (current > 1) {
      input.value = current - 1;
      input.dispatchEvent(new Event('input'));
    } else {
      input.value = '';
    }
  });
}

export function initAutoResizeTextarea() {
  const textarea = document.getElementById('observacoes');
  if (!textarea) {
    return;
  }

  const adjustHeight = () => {
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.max(96, textarea.scrollHeight)}px`;
  };

  textarea.addEventListener('input', adjustHeight);
}

export function initDateInput() {
  const input = document.getElementById('data');
  if (!input) {
    return;
  }

  input.addEventListener('click', () => {
    if (input.type !== 'date') {
      input.type = 'date';
    }
    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        return;
      }
    }
  });

  input.addEventListener('blur', () => {
    if (!input.value) {
      input.type = 'text';
    }
  });
}

function initPage() {
  initContatoForm();
  initStepperButtons();
  initAutoResizeTextarea();
  initDateInput();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPage);
} else {
  initPage();
}
