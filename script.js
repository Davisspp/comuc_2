// ===== SPLASH SCREEN =====
document.addEventListener('DOMContentLoaded', () => {
  const splashScreen = document.getElementById('splashScreen');
  if (splashScreen) setTimeout(() => splashScreen.remove(), 3300);
});

// Flip cards (mobile)
const flipCards = document.querySelectorAll('.flip-card');
const isMobile = () => window.innerWidth <= 768;

flipCards.forEach(card => {
  card.addEventListener('click', (e) => {
    if (e.target.closest('.btn-secondary')) return;
    if (isMobile()) {
      e.preventDefault();
      card.classList.toggle('flipped');
    }
  });
});

// Bloqueia flip ao virar Desktop
window.addEventListener('resize', () => {
  if (!isMobile()) flipCards.forEach(card => card.classList.remove('flipped'));
});

// Menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle) {
  menuToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('active'));
  });
}

// =============================
// FORM + QR CODE
// =============================

const API_URL = "https://comuc-2.onrender.com"; // URL DO BACKEND CERTA

const form = document.getElementById('formInscricao');
const qrContainer = document.getElementById('qrContainer');
const qrCode = document.getElementById('qrCode');

let inscricaoId = null;

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const church = document.getElementById('church').value.trim();
  const category = document.getElementById('category').value;
  const observations = document.getElementById('observations').value.trim();

  // VALIDAÇÕES
  if (fullName.length < 3) return showAlert('Nome deve ter no mínimo 3 caracteres', 'error');
  if (!email.includes('@')) return showAlert('Email inválido', 'error');
  if (phone.length < 10) return showAlert('Telefone inválido', 'error');
  if (church.length < 3) return showAlert('Nome da igreja deve ter no mínimo 3 caracteres', 'error');
  if (!category) return showAlert('Selecione uma categoria', 'error');

  try {
    showAlert('🔄 Processando inscrição...', 'info');

    const response = await fetch(`${API_URL}/api/inscricoes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, phone, church, category, observations })
    });

    if (!response.ok) return showAlert('Erro ao conectar com o servidor.', 'error');

    const result = await response.json();
    console.log("Resposta do backend:", result);

    inscricaoId = result.inscricaoId;

    qrCode.src = result.qrCodeUrl;
    qrContainer.style.display = "block";

    form.reset();
    showAlert('Inscrição enviada com sucesso!', 'success');

  } catch (error) {
    console.error(error);
    showAlert('Erro ao conectar com o servidor.', 'error');
  }
});

// =============================
// CONFIRMAR PAGAMENTO
// =============================

const btnConfirmPagamento = document.getElementById('btnConfirmPagamento');

if (btnConfirmPagamento) {
  btnConfirmPagamento.addEventListener('click', async () => {
    if (!inscricaoId)
      return showAlert('Nenhuma inscrição encontrada.', 'error');

    try {
      const response = await fetch(`${API_URL}/api/inscricoes/${inscricaoId}/pagamento`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status_pagamento: 1 })
      });

      if (!response.ok)
        return showAlert('Erro ao atualizar pagamento.', 'error');

      const result = await response.json();
      showAlert(result.message || 'Pagamento confirmado!', 'success');

    } catch (error) {
      console.error(error);
      showAlert('Erro ao conectar com o servidor.', 'error');
    }
  });
}

// =============================
// ALERTA BONITO
// =============================

function showAlert(message, type = 'info') {
  const alert = document.createElement('div');
  alert.className = `custom-alert alert-${type}`;
  alert.innerHTML = `<div class="alert-content">${message}</div>`;
  document.body.appendChild(alert);

  setTimeout(() => alert.classList.add('show'), 10);
  setTimeout(() => {
    alert.classList.remove('show');
    setTimeout(() => alert.remove(), 300);
  }, 4000);
}

const style = document.createElement('style');
style.textContent = `
  .custom-alert {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 24px;
    border-radius: 12px;
    font-weight: 600;
    font-size: 14px;
    z-index: 2000;
    opacity: 0;
    transform: translateX(400px);
    transition: all 0.3s ease;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  }
  .custom-alert.show {
    opacity: 1;
    transform: translateX(0);
  }
  .alert-success {
    background: linear-gradient(135deg, #10b981, #059669);
    color: white;
  }
  .alert-error {
    background: linear-gradient(135deg, #ef4444, #dc2626);
    color: white;
  }
  .alert-info {
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    color: white;
  }
`;
document.head.appendChild(style);
