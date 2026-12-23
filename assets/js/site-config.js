/**
 * Configuração central da PetVet Bauru.
 *
 * Edite apenas este arquivo para atualizar informações pendentes ("A confirmar")
 * sem precisar alterar o HTML das páginas.
 *
 * Regra editorial: nenhuma informação não verificada deve ser preenchida
 * como definitiva. Deixe campos em branco ("") ou com "A confirmar" até validação.
 */
window.SITE_CONFIG = {
  clinicName: "PetVet Bauru",
  tagline: "Clínica veterinária com destaque em dermatologia veterinária",
  city: "Bauru, SP",
  domainPlaceholder: "https://petvetbauru.com.br",
  legacyReferenceUrl: "https://petvetbauru.wixsite.com/petvetbauru",

  contact: {
    // Exemplo quando confirmado: "5514999999999" (somente dígitos, com DDI 55)
    whatsappNumber: "",
    whatsappDisplay: "A confirmar",
    whatsappDefaultMessage: "Olá! Gostaria de informações sobre atendimento na PetVet Bauru.",

    // Exemplo quando confirmado: "+551432000000"
    phoneHref: "",
    phoneDisplay: "A confirmar",

    // Exemplo quando confirmado: "contato@petvetbauru.com.br"
    email: "",
    emailDisplay: "A confirmar",

    // Exemplo quando confirmado: "https://instagram.com/seuusuario"
    instagramUrl: "",
    instagramDisplay: "A confirmar",
  },

  address: {
    street: "A confirmar",
    neighborhood: "A confirmar",
    cityState: "Bauru — SP",
    cep: "A confirmar",
    // Exemplo quando confirmado: URL de embed do Google Maps (https://www.google.com/maps/embed?...)
    mapsEmbedUrl: "",
    // Exemplo quando confirmado: link direto do Google Maps para abrir rotas
    mapsDirectionsUrl: "",
  },

  hours: [
    { label: "Segunda a sexta", value: "A confirmar" },
    { label: "Sábados", value: "A confirmar" },
    { label: "Domingos e feriados", value: "A confirmar" },
    { label: "Plantão / emergências", value: "A confirmar" },
  ],

  about: {
    founded: "A confirmar",
    historyNote:
      "Histórico detalhado, ano de fundação e marcos institucionais estão marcados como a confirmar e podem ser preenchidos diretamente em assets/js/site-config.js.",
    missionNote:
      "Espaço reservado para apresentar a filosofia clínica, o propósito da equipe e a forma de atendimento da PetVet Bauru após validação interna.",
  },

  // Adicione objetos reais quando confirmados:
  // { name: "Dra. Nome Completo", role: "Médica Veterinária", crmv: "CRMV-SP 00000", credentials: "...", photo: "assets/images/..." }
  team: [],

  // Serviços listados como estrutura editável.
  // Altere confirmed: true quando cada serviço for validado pela clínica.
  services: [
    {
      id: "dermatologia",
      number: "01",
      title: "Dermatologia veterinária",
      summary:
        "Foco especial da clínica no cuidado da pele, pelagem e orelhas de cães e gatos, com avaliação clínica atenta e acompanhamento individualizado.",
      status: "Destaque da clínica",
      confirmed: true,
      featured: true,
      icon: "leaf",
      href: "dermatologia.html",
      whatsappMessage:
        "Olá! Gostaria de saber mais sobre o atendimento em Dermatologia Veterinária na PetVet Bauru.",
    },
    {
      id: "consultas",
      number: "02",
      title: "Consultas veterinárias",
      summary:
        "Avaliação clínica geral, escuta cuidadosa ao tutor e orientação preventiva para acompanhar a saúde do pet em diferentes fases da vida.",
      status: "A confirmar",
      confirmed: false,
      icon: "stethoscope",
      whatsappMessage:
        "Olá! Gostaria de consultar a disponibilidade de Consultas Veterinárias na PetVet Bauru.",
    },
    {
      id: "vacinacao",
      number: "03",
      title: "Vacinação",
      summary:
        "Protocolos vacinais orientados conforme idade, estilo de vida e histórico individual de cada animal, mediante avaliação veterinária.",
      status: "A confirmar",
      confirmed: false,
      icon: "shield",
      whatsappMessage:
        "Olá! Gostaria de consultar a disponibilidade de Vacinação na PetVet Bauru.",
    },
    {
      id: "cirurgias",
      number: "04",
      title: "Cirurgias",
      summary:
        "Espaço previsto para procedimentos cirúrgicos e orientações pré e pós-operatórias, conforme estrutura e equipe confirmadas pela clínica.",
      status: "A confirmar",
      confirmed: false,
      icon: "heartPulse",
      whatsappMessage:
        "Olá! Gostaria de consultar informações sobre procedimentos cirúrgicos na PetVet Bauru.",
    },
    {
      id: "internacao",
      number: "05",
      title: "Internação",
      summary:
        "Espaço previsto para observação clínica e cuidados assistidos. Estrutura, horários e critérios de internação a confirmar com a equipe.",
      status: "A confirmar",
      confirmed: false,
      icon: "bed",
      whatsappMessage:
        "Olá! Gostaria de saber se há serviço de Internação disponível na PetVet Bauru.",
    },
    {
      id: "exames",
      number: "06",
      title: "Exames",
      summary:
        "Apoio diagnóstico para embasar condutas veterinárias com segurança. Tipos de exames realizados na unidade ou via parceria a confirmar.",
      status: "A confirmar",
      confirmed: false,
      icon: "microscope",
      whatsappMessage:
        "Olá! Gostaria de verificar quais Exames são realizados na PetVet Bauru.",
    },
    {
      id: "farmacia",
      number: "07",
      title: "Farmácia veterinária",
      summary:
        "Espaço destinado a orientar tutores sobre itens e prescrições disponíveis na unidade, sujeito à confirmação de estoque e funcionamento.",
      status: "A confirmar",
      confirmed: false,
      icon: "pill",
      whatsappMessage:
        "Olá! Gostaria de consultar a disponibilidade da Farmácia Veterinária na PetVet Bauru.",
    },
    {
      id: "emergencia",
      number: "08",
      title: "Atendimento de emergência",
      summary:
        "Canal previsto para informar regras, horários e disponibilidade de urgência e emergência após validação com a clínica.",
      status: "A confirmar",
      confirmed: false,
      icon: "activity",
      whatsappMessage:
        "Olá! Gostaria de confirmar se a PetVet Bauru oferece atendimento de emergência e seus horários.",
    },
  ],

  // Diferenciais editáveis — marque como confirmado apenas após validação da clínica.
  differentials: [
    {
      title: "Olhar dedicado à dermatologia veterinária",
      description:
        "Área de destaque da clínica, com foco no conforto cutâneo e no acompanhamento individualizado de cães e gatos.",
      status: "Foco informado",
    },
    {
      title: "Atendimento acolhedor e comunicação clara",
      description:
        "Proposta editorial de escuta atenta ao tutor, ambiente calmo e orientações objetivas. Detalhes de rotina interna a confirmar.",
      status: "A confirmar",
    },
    {
      title: "Infraestrutura e recursos diagnósticos",
      description:
        "Equipamentos, salas dedicadas, protocolos de higiene e parcerias laboratoriais devem ser descritos após validação técnica.",
      status: "A confirmar",
    },
    {
      title: "Qualificação da equipe e registros",
      description:
        "Espaço reservado para diplomas, especializações e registros no CRMV-SP dos profissionais responsáveis.",
      status: "A confirmar",
    },
  ],

  // Avaliações reais de clientes (NÃO inventar depoimentos).
  // Formato quando confirmado:
  // { author: "Nome real", source: "Google", date: "MM/AAAA", rating: 5, text: "Texto real autorizado." }
  reviews: [],
  googleReviewsUrl: "",
};
