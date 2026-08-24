/* =====================================================
   ESTADO DO SISTEMA
===================================================== */

const state = {

  currentAudit: {
    id: 1042,
    store: "Unidade Tirol",
    product: "Pão francês",
    date: "2026-08-19",
    score: 8.7,
    morningPhoto: null,
    afternoonPhoto: null
  },

  responsibles: [

    {
      id: 1,
      name: "Maria Silva",
      email: "maria@email.com",
      role: "Gerente de Loja",
      store: "Unidade Tirol",
      active: true
    },

    {
      id: 2,
      name: "João Silva",
      email: "joao@email.com",
      role: "Supervisor",
      store: "Unidade Tirol",
      active: true
    },

    {
      id: 3,
      name: "Carlos Santos",
      email: "carlos@email.com",
      role: "Gerente de Loja",
      store: "Unidade Petrópolis",
      active: true
    }

  ],

  emailHistory: []

};


/* =====================================================
   LOGIN
===================================================== */

function login(){

  const user =
    document.getElementById("loginUser").value.trim();

  const password =
    document.getElementById("loginPassword").value.trim();

  if(!user || !password){

    showToast("Digite usuário e senha.");

    return;
  }

  document
    .getElementById("loginScreen")
    .classList.add("hidden");

  document
    .getElementById("system")
    .classList.remove("hidden");

  updateRecipients();

  showToast("Bem-vindo ao QualiPão!");

}


/* =====================================================
   NAVEGAÇÃO
===================================================== */

const pageTitles = {

  dashboard:"Dashboard",
  audit:"Nova auditoria",
  evaluation:"Resultado da auditoria",
  history:"Histórico",
  stores:"Lojas",
  responsibles:"Responsáveis",
  ranking:"Benchmarking",
  criteria:"Critérios de avaliação",
  admin:"Administração"

};


function navigate(pageId, button){

  document
    .querySelectorAll(".page")
    .forEach(page => {

      page.classList.remove("active");

    });


  const page =
    document.getElementById(pageId);


  if(page){

    page.classList.add("active");

  }


  document
    .querySelectorAll(".nav-item")
    .forEach(item => {

      item.classList.remove("active");

    });


  if(button){

    button.classList.add("active");

  }


  document
    .getElementById("pageTitle")
    .innerText =
      pageTitles[pageId] || "QualiPão";


  window.scrollTo({

    top:0,
    behavior:"smooth"

  });


  if(pageId === "responsibles"){

    renderResponsibles();

  }

}


/* =====================================================
   FOTOS
===================================================== */

function openCamera(type){

  document
    .getElementById(type + "Camera")
    .click();

}


function openGallery(type){

  document
    .getElementById(type + "Gallery")
    .click();

}


function handlePhoto(input,type){

  if(
    !input.files ||
    !input.files[0]
  ){

    return;

  }


  const file =
    input.files[0];


  if(!file.type.startsWith("image/")){

    showToast("Arquivo inválido.");

    return;

  }


  const reader =
    new FileReader();


  reader.onload = function(e){

    const preview =
      document.getElementById(
        type + "Preview"
      );


    preview.src =
      e.target.result;


    preview.style.display =
      "block";


    const area =
      document.getElementById(
        type + "Area"
      );


    const placeholder =
      area.querySelector(
        ".upload-placeholder"
      );


    if(placeholder){

      placeholder.style.display =
        "none";

    }


    const status =
      document.getElementById(
        type + "Status"
      );


    status.innerText =
      "Carregada";


    status.style.color =
      "var(--success)";


    status.style.background =
      "var(--success-bg)";


    if(type === "morning"){

      state.currentAudit.morningPhoto =
        e.target.result;

    }else{

      state.currentAudit.afternoonPhoto =
        e.target.result;

    }


    showToast(
      "Foto carregada com sucesso."
    );

  };


  reader.readAsDataURL(file);

}


/* =====================================================
   AUDITORIA
===================================================== */

function startAudit(){

  if(!state.currentAudit.morningPhoto){

    showToast(
      "Adicione a foto da manhã."
    );

    return;

  }


  if(!state.currentAudit.afternoonPhoto){

    showToast(
      "Adicione a foto da tarde."
    );

    return;

  }


  state.currentAudit.store =
    document.getElementById(
      "auditStore"
    ).value;


  state.currentAudit.product =
    document.getElementById(
      "auditProduct"
    ).value;


  state.currentAudit.date =
    document.getElementById(
      "auditDate"
    ).value;


  showToast(
    "Analisando as imagens..."
  );


  /*
    FUTURO BACKEND / IA

    Aqui será feita a chamada para
    o serviço responsável pela análise
    real das imagens.

    Exemplo:

    fetch("/api/audits/analyze", {
      method:"POST",
      body:formData
    })

  */


  setTimeout(() => {

    document
      .getElementById("audit")
      .classList.remove("active");


    document
      .getElementById("evaluation")
      .classList.add("active");


    document
      .getElementById("pageTitle")
      .innerText =
        "Resultado da auditoria";


    document
      .getElementById("resultStore")
      .innerText =
        state.currentAudit.store;


    document
      .getElementById("resultInfo")
      .innerText =
        state.currentAudit.product +
        " • " +
        formatDate(
          state.currentAudit.date
        );


    showToast(
      "Auditoria concluída!"
    );

  },1500);

}


/* =====================================================
   RESPONSÁVEIS
===================================================== */

function getStoreResponsibles(store){

  return state.responsibles.filter(
    person =>
      person.store === store &&
      person.active
  );

}


function updateRecipients(){

  const store =
    document.getElementById(
      "auditStore"
    ).value;


  const recipients =
    getStoreResponsibles(store);


  const container =
    document.getElementById(
      "recipientList"
    );


  if(!recipients.length){

    container.innerHTML = `
      <div class="empty-state">
        Nenhum responsável ativo cadastrado.
      </div>
    `;

    return;

  }


  container.innerHTML =
    recipients.map(person => `

      <div class="recipient">

        <div class="recipient-avatar">
          ${getInitials(person.name)}
        </div>

        <div>

          <strong>
            ${escapeHTML(person.name)}
          </strong>

          <small>
            ${escapeHTML(person.role)}
            • ${escapeHTML(person.email)}
          </small>

        </div>

      </div>

    `).join("");

}


function renderResponsibles(){

  const table =
    document.getElementById(
      "responsiblesTable"
    );


  table.innerHTML =
    state.responsibles.map(person => `

      <tr>

        <td>
          <strong>
            ${escapeHTML(person.name)}
          </strong>
        </td>

        <td>
          ${escapeHTML(person.email)}
        </td>

        <td>
          ${escapeHTML(person.role)}
        </td>

        <td>
          ${escapeHTML(person.store)}
        </td>

        <td>

          ${
            person.active

            ?

            `<span class="badge success">
              ATIVO
            </span>`

            :

            `<span class="badge danger">
              INATIVO
            </span>`
          }

        </td>

      </tr>

    `).join("");

}


function openResponsibleModal(){

  document
    .getElementById("responsibleModal")
    .classList.add("open");

}


function saveResponsible(){

  const name =
    document.getElementById(
      "responsibleName"
    ).value.trim();


  const email =
    document.getElementById(
      "responsibleEmail"
    ).value.trim();


  const role =
    document.getElementById(
      "responsibleRole"
    ).value.trim();


  const store =
    document.getElementById(
      "responsibleStore"
    ).value;


  if(!name || !email || !role){

    showToast(
      "Preencha todos os campos."
    );

    return;

  }


  state.responsibles.push({

    id:
      Date.now(),

    name,
    email,
    role,
    store,

    active:true

  });


  closeModal(
    "responsibleModal"
  );


  renderResponsibles();

  updateRecipients();


  document
    .getElementById(
      "responsibleName"
    ).value = "";


  document
    .getElementById(
      "responsibleEmail"
    ).value = "";


  document
    .getElementById(
      "responsibleRole"
    ).value = "";


  showToast(
    "Responsável cadastrado."
  );

}


function filterResponsible(store){

  navigate("responsibles");

  setTimeout(() => {

    const people =
      getStoreResponsibles(store);

    showToast(
      `${people.length} responsável(is) ativo(s) em ${store}.`
    );

  },100);

}


/* =====================================================
   MODAL DE E-MAIL
===================================================== */

function confirmEmail(){

  const store =
    state.currentAudit.store;


  const recipients =
    getStoreResponsibles(store);


  if(!recipients.length){

    showToast(
      "Esta loja não possui responsáveis ativos."
    );

    return;

  }


  document
    .getElementById(
      "emailConfirmationTitle"
    )
    .innerText =
      `Enviar relatório da ${store} para ${recipients.length} destinatário(s)?`;


  document
    .getElementById(
      "emailConfirmationText"
    )
    .innerText =
      "O relatório completo será enviado aos responsáveis cadastrados da loja.";


  const container =
    document.getElementById(
      "emailRecipients"
    );


  container.innerHTML =
    recipients.map(person => `

      <div class="email-recipient">

        <div class="recipient-avatar">
          ${getInitials(person.name)}
        </div>

        <div>

          <strong>
            ${escapeHTML(person.name)}
          </strong>

          <small>
            ${escapeHTML(person.email)}
          </small>

        </div>

      </div>

    `).join("");


  document
    .getElementById(
      "emailSubject"
    )
    .innerText =
      `QualiPão — Auditoria ${store} — ${state.currentAudit.product} — ${formatDate(state.currentAudit.date)}`;


  document
    .getElementById(
      "emailModal"
    )
    .classList.add("open");

}


/* =====================================================
   ENVIO DE E-MAIL
===================================================== */

async function sendReportEmail(){

  const button =
    document.getElementById(
      "sendEmailButton"
    );


  const recipients =
    getStoreResponsibles(
      state.currentAudit.store
    );


  if(!recipients.length){

    showToast(
      "Nenhum destinatário disponível."
    );

    return;

  }


  button.disabled = true;

  button.innerText =
    "Enviando...";


  /*
    ====================================================
    IMPORTANTE
    ====================================================

    O navegador NÃO deve possuir:

    - senha de e-mail
    - API Key
    - token do SendGrid
    - token do Resend
    - senha SMTP

    O frontend deve chamar um backend seguro.

    Exemplo futuro:

    POST /api/reports/send

    {
      auditId,
      recipients
    }

    O backend será responsável por:

    1. Recuperar auditoria
    2. Gerar PDF
    3. Recuperar fotos
    4. Montar e-mail
    5. Enviar via serviço transacional
    6. Registrar histórico
  */


  try{

    /*
      DEMONSTRAÇÃO LOCAL

      Quando o backend existir,
      substituir este bloco por:

      const response = await fetch(
        "/api/reports/send",
        {
          method:"POST",
          headers:{
            "Content-Type":
              "application/json"
          },
          body:JSON.stringify({
            auditId:
              state.currentAudit.id
          })
        }
      );

      if(!response.ok){
        throw new Error(
          "Falha no servidor."
        );
      }
    */


    await fakeBackendRequest();


    const now =
      new Date();


    recipients.forEach(person => {

      state.emailHistory.push({

        auditId:
          state.currentAudit.id,

        recipient:
          person.name,

        email:
          person.email,

        date:
          formatDateISO(now),

        time:
          formatTime(now),

        status:
          "Enviado",

        error:
          null

      });

    });


    closeModal("emailModal");


    renderEmailHistory();


    button.disabled = false;

    button.innerText =
      "✉️ Enviar relatório";


    showToast(
      "Relatório enviado com sucesso."
    );


  }catch(error){

    button.disabled = false;

    button.innerText =
      "✉️ Enviar relatório";


    state.emailHistory.push({

      auditId:
        state.currentAudit.id,

      recipient:
        "Destinatários da auditoria",

      email:
        "",

      date:
        formatDateISO(new Date()),

      time:
        formatTime(new Date()),

      status:
        "Falha no envio",

      error:
        error.message ||
        "Erro desconhecido"

    });


    renderEmailHistory();


    showToast(
      "Falha no envio do relatório."
    );

  }

}


function fakeBackendRequest(){

  return new Promise(
    resolve => {

      setTimeout(
        resolve,
        1300
      );

    }
  );

}


/* =====================================================
   HISTÓRICO DE E-MAIL
===================================================== */

function renderEmailHistory(){

  const container =
    document.getElementById(
      "emailStatus"
    );


  if(!state.emailHistory.length){

    container.innerHTML = `
      <div class="empty-state">
        Nenhum envio realizado ainda.
      </div>
    `;

    return;

  }


  container.innerHTML =
    state.emailHistory.map(item => `

      <div class="email-history-row"
           style="
             display:flex;
             align-items:center;
             justify-content:space-between;
             padding:13px 21px;
             border-bottom:1px solid #f0f2f4;
           ">

        <div>

          <strong style="
            display:block;
            font-size:10px;
          ">
            ${escapeHTML(item.email || item.recipient)}
          </strong>

          <small style="
            display:block;
            color:#7b8792;
            font-size:8px;
            margin-top:3px;
          ">
            Auditoria #${item.auditId}
            • ${item.date}
            • ${item.time}
          </small>

          ${
            item.error

            ?

            `<small style="
              display:block;
              color:#d64545;
              font-size:8px;
              margin-top:4px;
            ">
              Motivo: ${escapeHTML(item.error)}
            </small>`

            :

            ""
          }

        </div>

        ${
          item.status === "Enviado"

          ?

          `<span class="badge success">
            ✓ ENVIADO
          </span>`

          :

          `<span class="badge danger">
            ✕ FALHA
          </span>`
        }

      </div>

    `).join("");

}


/* =====================================================
   RELATÓRIO
===================================================== */

function viewReport(){

  showToast(
    "Visualização do relatório preparada."
  );


  /*
    Futuramente:

    window.open(
      `/api/reports/${state.currentAudit.id}`,
      "_blank"
    );

  */

}


function downloadPDF(){

  showToast(
    "Gerando PDF do relatório..."
  );


  /*
    Futuramente:

    window.open(
      `/api/reports/${state.currentAudit.id}/pdf`,
      "_blank"
    );

  */

}


/* =====================================================
   MODAIS
===================================================== */

function closeModal(id){

  document
    .getElementById(id)
    .classList.remove("open");

}


/* =====================================================
   TOAST
===================================================== */

let toastTimer;


function showToast(message){

  const toast =
    document.getElementById(
      "toast"
    );


  toast.innerText =
    message;


  toast.classList.add(
    "show"
  );


  clearTimeout(
    toastTimer
  );


  toastTimer =
    setTimeout(() => {

      toast.classList.remove(
        "show"
      );

    },3000);

}


/* =====================================================
   UTILITÁRIOS
===================================================== */

function getInitials(name){

  return name
    .split(" ")
    .slice(0,2)
    .map(word => word[0])
    .join("")
    .toUpperCase();

}


function formatDate(date){

  if(!date) return "";

  const parts =
    date.split("-");

  return `
    ${parts[2]}/${parts[1]}/${parts[0]}
  `;

}


function formatDateISO(date){

  const y =
    date.getFullYear();

  const m =
    String(
      date.getMonth()+1
    ).padStart(2,"0");

  const d =
    String(
      date.getDate()
    ).padStart(2,"0");

  return `${d}/${m}/${y}`;

}


function formatTime(date){

  return date.toLocaleTimeString(
    "pt-BR",
    {
      hour:"2-digit",
      minute:"2-digit"
    }
  );

}


function escapeHTML(value){

  return String(value)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");

}


/* =====================================================
   INICIALIZAÇÃO
===================================================== */

document.addEventListener(
  "DOMContentLoaded",
  () => {

    updateRecipients();

    renderResponsibles();

    renderEmailHistory();

  }
);