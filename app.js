// Dados dos vídeos reais dos 16 módulos do CleanControl
const tourData = {
  dashboard: {
    title: "01. Dashboard Executivo",
    desc: "Visão imediata de vendas, serviços agendados, orçamentos pendentes, receitas e despesas.",
    video: "./assets/videos/01-dashboard.webm"
  },
  crm: {
    title: "02. CRM e Funil de Leads",
    desc: "Acompanhe negociações desde o primeiro contato (com @ das redes sociais) até o fechamento.",
    video: "./assets/videos/02-crm.webm"
  },
  clientes: {
    title: "03. Clientes e Histórico",
    desc: "Base completa de contatos, endereços, CEP para cálculo de deslocamento e histórico de atendimentos.",
    video: "./assets/videos/03-clientes.webm"
  },
  orcamentos: {
    title: "04. Orçamentos e Recibos PDF",
    desc: "Cálculo por m² ou unitário, desconto percentual, deslocamento por CEP e envio direto no WhatsApp.",
    video: "./assets/videos/04-orcamentos.webm"
  },
  agenda: {
    title: "05. Agenda & Agenda Flow",
    desc: "Organize atendimentos por Dia, Semana ou Mês, com fila de coletas de tapetes integrada.",
    video: "./assets/videos/05-agenda.webm"
  },
  tapetes: {
    title: "06. Kanban de Tapetes",
    desc: "Controle visual de cada tapete: Fila de Coleta, Coletado, Em Lavagem, Pronto/Seco e Entregue.",
    video: "./assets/videos/06-kanban-tapetes.webm"
  },
  financeiro: {
    title: "07. Financeiro Completo",
    desc: "Fluxo de caixa, controle de entradas, despesas e resultados da operação em tempo real.",
    video: "./assets/videos/07-financeiro.webm"
  },
  relatorios: {
    title: "08. Relatórios Gerenciais",
    desc: "Indicadores detalhados de faturamento, serviços realizados e desempenho da empresa.",
    video: "./assets/videos/08-relatorios.webm"
  },
  equipe: {
    title: "09. Equipe & Técnicos",
    desc: "Gestão de colaboradores e atribuição de técnicos responsáveis pelos serviços.",
    video: "./assets/videos/09-equipe.webm"
  },
  frota: {
    title: "10. Controle de Frota",
    desc: "Acompanhamento de veículos utilizados nas rotas de atendimento e coletas.",
    video: "./assets/videos/10-frota.webm"
  },
  equipamentos: {
    title: "11. Equipamentos",
    desc: "Cadastro e controle de extratoras, politrizes e máquinas da sua operação.",
    video: "./assets/videos/11-equipamentos.webm"
  },
  estoque: {
    title: "12. Estoque de Produtos",
    desc: "Controle de produtos químicos, impermeabilizantes e insumos para nunca faltar material.",
    video: "./assets/videos/12-estoque.webm"
  },
  fornecedores: {
    title: "13. Fornecedores",
    desc: "Cadastro organizado dos seus parceiros e fornecedores de insumos e equipamentos.",
    video: "./assets/videos/13-fornecedores.webm"
  },
  ajuda: {
    title: "14. Ajuda e Manual Integrado",
    desc: "Manual completo dentro do sistema para treinar sua equipe rapidamente.",
    video: "./assets/videos/14-ajuda.webm"
  },
  configuracoes: {
    title: "15. Configurações & Tabela de Preços",
    desc: "Personalize dados da empresa, CEP base, taxas de deslocamento, tabela de preços e templates de WhatsApp.",
    video: "./assets/videos/15-configuracoes.webm"
  },
  auditoria: {
    title: "16. Auditoria do Sistema",
    desc: "Registro completo de ações para máxima segurança e rastreabilidade dos dados.",
    video: "./assets/videos/16-auditoria.webm"
  }
};

// Controle das abas do Tour com Vídeo em sequência automática
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const tourTitle = document.getElementById("tour-title");
const tourDesc = document.getElementById("tour-desc");
const tourVideo = document.getElementById("tour-video");

let currentIndex = 0;
let autoSequence = true;

function loadVideoByIndex(index) {
  const btn = tabButtons[index];
  if (!btn) return;
  const key = btn.dataset.tab;
  const item = tourData[key];
  if (!item) return;

  currentIndex = index;

  tabButtons.forEach((b) => {
    b.classList.remove("bg-gradient-to-r", "from-purple-600", "to-cyan-500", "text-white");
    b.classList.add("bg-white/5", "text-slate-300");
  });

  btn.classList.remove("bg-white/5", "text-slate-300");
  btn.classList.add("bg-gradient-to-r", "from-purple-600", "to-cyan-500", "text-white");

  tourTitle.textContent = item.title;
  tourDesc.textContent = item.desc;
  tourVideo.src = item.video;
  tourVideo.load();
  tourVideo.play().catch(() => {});
}

// Quando o vídeo termina, avança para o próximo em sequência (se autoSequence estiver ativo)
tourVideo.addEventListener("ended", () => {
  if (!autoSequence) return;
  const nextIndex = (currentIndex + 1) % tabButtons.length;
  loadVideoByIndex(nextIndex);
});

// Se o usuário escolher um vídeo específico, pausa a reprodução automática em sequência
tabButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    autoSequence = false;
    loadVideoByIndex(index);
  });
});

// Envio do formulário de Cadastro para Mais Informações para icognitron@gmail.com
const authFeedback = document.getElementById("auth-feedback");
const signupForm = document.getElementById("signup-form");
const submitBtn = document.getElementById("submit-btn");

function showFeedback(message, isSuccess = true) {
  authFeedback.textContent = message;
  authFeedback.classList.remove("hidden", "bg-emerald-500/15", "text-emerald-300", "border", "border-emerald-500/30", "bg-rose-500/15", "text-rose-300", "border-rose-500/30");
  if (isSuccess) {
    authFeedback.classList.add("bg-emerald-500/15", "text-emerald-300", "border", "border-emerald-500/30");
  } else {
    authFeedback.classList.add("bg-rose-500/15", "text-rose-300", "border", "border-rose-500/30");
  }
}

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nome = document.getElementById("nome").value.trim();
  const empresa = document.getElementById("empresa").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const email = document.getElementById("email").value.trim();
  const mensagem = document.getElementById("mensagem").value.trim();

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";
  }

  try {
    const response = await fetch("https://formsubmit.co/ajax/icognitron@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        _subject: `Novo contato CleanControl - ${nome}`,
        _captcha: "false",
        Nome: nome,
        Empresa: empresa || "Não informada",
        WhatsApp: whatsapp,
        Email: email,
        Mensagem: mensagem || "Sem mensagem adicional"
      })
    });

    if (response.ok) {
      showFeedback(`Obrigado, ${nome}! Seus dados foram enviados com sucesso para nossa equipe.`);
      signupForm.reset();
    } else {
      showFeedback("Não foi possível enviar no momento. Tente novamente em instantes.", false);
    }
  } catch (err) {
    const subject = encodeURIComponent(`Mais informações CleanControl - ${nome}`);
    const body = encodeURIComponent(
      `Nome: ${nome}\nEmpresa: ${empresa || "Não informada"}\nWhatsApp: ${whatsapp}\nE-mail: ${email}\nMensagem: ${mensagem || "Sem mensagem adicional"}`
    );
    window.location.href = `mailto:icognitron@gmail.com?subject=${subject}&body=${body}`;
    showFeedback("Abrimos seu aplicativo de e-mail para concluir o envio para icognitron@gmail.com.");
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Enviar";
    }
  }
});

// Área Exclusiva de Feedback do Aplicativo
const starButtons = document.querySelectorAll(".star-btn");
const fbNotaInput = document.getElementById("fb-nota");
const starLabel = document.getElementById("star-label");
const feedbackForm = document.getElementById("feedback-form");
const fbStatus = document.getElementById("fb-status");
const fbSubmitBtn = document.getElementById("fb-submit-btn");

starButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const rating = Number(btn.dataset.star);
    fbNotaInput.value = rating;
    if (starLabel) starLabel.textContent = `${rating}/5`;
    starButtons.forEach((b) => {
      const val = Number(b.dataset.star);
      b.classList.toggle("text-amber-400", val <= rating);
      b.classList.toggle("text-slate-600", val > rating);
    });
  });
});

if (feedbackForm) {
  feedbackForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = document.getElementById("fb-nome").value.trim();
    const nota = fbNotaInput.value;
    const comentario = document.getElementById("fb-comentario").value.trim();

    if (fbSubmitBtn) {
      fbSubmitBtn.disabled = true;
      fbSubmitBtn.textContent = "Enviando...";
    }

    try {
      const response = await fetch("https://formsubmit.co/ajax/icognitron@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: `Feedback CleanControl (${nota}/5) - ${nome}`,
          _captcha: "false",
          Nome: nome,
          Avaliacao: `${nota} de 5 estrelas`,
          Feedback: comentario
        })
      });

      fbStatus.classList.remove("hidden", "bg-rose-500/15", "text-rose-300", "border-rose-500/30");
      fbStatus.classList.add("bg-emerald-500/15", "text-emerald-300", "border", "border-emerald-500/30");
      if (response.ok) {
        fbStatus.textContent = `Obrigado pelo seu feedback, ${nome}!`;
        feedbackForm.reset();
        fbNotaInput.value = "5";
        if (starLabel) starLabel.textContent = "5/5";
        starButtons.forEach((b) => {
          b.classList.add("text-amber-400");
          b.classList.remove("text-slate-600");
        });
      } else {
        throw new Error("Falha no envio");
      }
    } catch (err) {
      const subject = encodeURIComponent(`Feedback CleanControl (${nota}/5) - ${nome}`);
      const body = encodeURIComponent(`Nome: ${nome}\nNota: ${nota}/5 estrelas\nFeedback:\n${comentario}`);
      window.location.href = `mailto:icognitron@gmail.com?subject=${subject}&body=${body}`;
      fbStatus.classList.remove("hidden");
      fbStatus.classList.add("bg-emerald-500/15", "text-emerald-300", "border", "border-emerald-500/30");
      fbStatus.textContent = "Abrimos seu aplicativo de e-mail para concluir o envio do feedback.";
    } finally {
      if (fbSubmitBtn) {
        fbSubmitBtn.disabled = false;
        fbSubmitBtn.textContent = "Enviar Feedback";
      }
    }
  });
}
