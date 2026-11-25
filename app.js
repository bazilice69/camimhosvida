(() => {
  'use strict';

  const ui = {
    start: document.getElementById('startScreen'), setup: document.getElementById('setupScreen'), starter: document.getElementById('starterScreen'), path: document.getElementById('pathScreen'), career: document.getElementById('careerScreen'), game: document.getElementById('gameScreen'), final: document.getElementById('finalScreen'),
    begin: document.getElementById('beginButton'), reset: document.getElementById('resetButton'), setupContinue: document.getElementById('setupContinueButton'), playerName: document.getElementById('playerName'), homeChoices: document.getElementById('homeChoices'), starterChoices: document.getElementById('starterChoices'), back: document.getElementById('backPathButton'), choices: document.getElementById('careerChoices'),
    careerKicker: document.getElementById('careerKicker'), careerTitle: document.getElementById('careerTitle'), age: document.getElementById('ageValue'), money: document.getElementById('moneyValue'), happiness: document.getElementById('happinessValue'),
    pathValue: document.getElementById('pathValue'), assets: document.getElementById('assetsValue'), family: document.getElementById('familyValue'), lifeTitle: document.getElementById('lifeTitle'), eventTitle: document.getElementById('eventTitle'), eventText: document.getElementById('eventText'), actions: document.getElementById('choiceActions'), building: document.getElementById('sceneBuilding'),
    finalKicker: document.getElementById('finalKicker'), finalTitle: document.getElementById('finalTitle'), finalText: document.getElementById('finalText'), finalStats: document.getElementById('finalStats'), newLife: document.getElementById('newLifeButton'),
  };

  const paths = {
    faculty: {
      label: 'FACULDADE',
      title: 'QUAL PROFISSÃO VOCÊ QUER SEGUIR?',
      careers: [
        { name: 'TECNOLOGIA', icon: '⌘', work: 'PROGRAMADOR(A)', income: 780, study: 420, color: '#8067b4' },
        { name: 'SAÚDE', icon: '+', work: 'PROFISSIONAL DA SAÚDE', income: 920, study: 580, color: '#d95757' },
        { name: 'DIREITO', icon: '§', work: 'ADVOGADO(A)', income: 850, study: 530, color: '#355b9d' },
        { name: 'EDUCAÇÃO', icon: '★', work: 'PROFESSOR(A)', income: 620, study: 330, color: '#4d9b62' },
        { name: 'ARTES', icon: '♫', work: 'ARTISTA', income: 540, study: 290, color: '#ef8846' },
      ],
    },
    business: {
      label: 'NEGÓCIOS',
      title: 'QUAL NEGÓCIO VOCÊ QUER ABRIR?',
      careers: [
        { name: 'RESTAURANTE', icon: '▣', work: 'DONO(A) DE RESTAURANTE', income: 860, study: 540, color: '#ef8846' },
        { name: 'LOJA DE ROUPAS', icon: '♧', work: 'DONO(A) DE LOJA', income: 740, study: 420, color: '#d95757' },
        { name: 'OFICINA', icon: '⚙', work: 'DONO(A) DE OFICINA', income: 790, study: 470, color: '#576f9e' },
        { name: 'MERCADO', icon: '▤', work: 'DONO(A) DE MERCADO', income: 700, study: 390, color: '#4d9b62' },
        { name: 'ESTÚDIO DE JOGOS', icon: '◉', work: 'CRIADOR(A) DE JOGOS', income: 680, study: 440, color: '#8067b4' },
      ],
    },
  };

  let state;

  function freshState(inheritance = 0) {
    state = { age: 18, money: 2000 + inheritance, assets: 0, happiness: 72, children: 0, inheritance, name: 'ALEX', home: 'family', starterChoice: null, path: null, career: null, year: 0 };
  }

  function show(name) {
    Object.entries({ start: ui.start, setup: ui.setup, starter: ui.starter, path: ui.path, career: ui.career, game: ui.game, final: ui.final }).forEach(([key, screen]) => {
      const visible = key === name;
      screen.classList.toggle('visible', visible);
      screen.setAttribute('aria-hidden', String(!visible));
    });
  }

  function money(value) {
    const formatted = Math.abs(Math.round(value)).toLocaleString('pt-BR');
    return value < 0 ? `-R$ ${formatted}` : `R$ ${formatted}`;
  }

  function setHome(home) {
    state.home = home;
    ui.homeChoices.querySelectorAll('[data-home]').forEach((button) => button.classList.toggle('selected', button.dataset.home === home));
  }

  function beginLifeSetup() {
    state.name = ui.playerName.value.trim().toUpperCase().slice(0, 16) || 'ALEX';
    if (state.home === 'family') {
      state.money += 250;
      state.happiness += 8;
    } else {
      state.money -= 350;
      state.happiness -= 4;
    }
    show('starter');
  }

  function chooseStarterMoney(choice) {
    state.starterChoice = choice;
    const changes = { save: { money: 500, assets: 0, happiness: 1 }, study: { money: 0, assets: 330, happiness: 5 }, invest: { money: 0, assets: 650, happiness: 3 } };
    const change = changes[choice];
    state.money += change.money;
    state.assets += change.assets;
    state.happiness += change.happiness;
    show('path');
  }

  function selectPath(path) {
    state.path = path;
    ui.careerKicker.textContent = state.inheritance ? `${paths[path].label} • HERANÇA: ${money(state.inheritance)}` : paths[path].label;
    ui.careerTitle.textContent = paths[path].title;
    ui.choices.innerHTML = paths[path].careers.map((career, index) => `<button class="career-choice" data-career="${index}" type="button"><span>${career.icon}</span><span><strong>${career.name}</strong><small>${path === 'faculty' ? 'Prepare-se para estudar e trabalhar.' : 'Invista e conquiste clientes.'}</small></span></button>`).join('');
    show('career');
  }

  function selectCareer(index) {
    state.career = paths[state.path].careers[Number(index)];
    state.assets += state.path === 'business' ? 900 : 250;
    state.money -= state.path === 'business' ? 1200 : 300;
    state.happiness = Math.min(100, state.happiness + 5);
    updateDashboard();
    createYearEvent();
    show('game');
  }

  function updateDashboard() {
    ui.age.textContent = state.age;
    ui.money.textContent = money(state.money);
    ui.happiness.textContent = `${Math.round(state.happiness)}%`;
    ui.pathValue.textContent = state.path === 'faculty' ? 'FACULDADE' : 'NEGÓCIOS';
    ui.assets.textContent = money(state.assets);
    const home = state.home === 'family' ? 'Com a família' : 'Mora sozinho';
    ui.family.textContent = state.children ? `${home} • ${state.children} filho${state.children > 1 ? 's' : ''}` : home;
    ui.lifeTitle.textContent = state.career ? `${state.name}: ${state.career.work}` : 'Sua história';
    ui.building.style.background = state.career?.color ?? '#d88358';
  }

  function createYearEvent() {
    if (state.age >= 80) return finishLife();
    const events = state.path === 'faculty' ? facultyEvents() : businessEvents();
    const event = events[(state.year + state.age) % events.length];
    ui.eventTitle.textContent = event.title;
    ui.eventText.textContent = event.text;
    ui.actions.innerHTML = event.actions.map((action, index) => `<button class="action-button ${index === 1 ? 'alt' : ''}" data-action="${action.id}" type="button">${action.label}</button>`).join('');
  }

  function facultyEvents() {
    const studying = state.age < 23;
    return studying ? [
      { title: 'O SEMESTRE COMEÇOU', text: `Você precisa se dedicar para se tornar ${state.career.work}. O que vai fazer?`, actions: [{ id: 'study', label: 'ESTUDAR BASTANTE' }, { id: 'balance', label: 'ESTUDAR E DESCANSAR' }] },
      { title: 'SURGIU UM ESTÁGIO', text: 'É uma chance de aprender e ganhar uma pequena renda.', actions: [{ id: 'internship', label: 'ACEITAR O ESTÁGIO' }, { id: 'focus', label: 'FOCAR NOS ESTUDOS' }] },
    ] : [
      { title: 'UMA NOVA OPORTUNIDADE', text: `Seu trabalho como ${state.career.work} pode crescer este ano.`, actions: [{ id: 'work-hard', label: 'TRABALHAR MUITO' }, { id: 'balance-work', label: 'TER TEMPO PRA VIDA' }] },
      { title: 'CURSO DE ESPECIALIZAÇÃO', text: 'Você pode investir na carreira ou guardar o dinheiro.', actions: [{ id: 'specialize', label: 'FAZER O CURSO' }, { id: 'save', label: 'GUARDAR DINHEIRO' }] },
    ];
  }

  function businessEvents() {
    return [
      { title: 'SEU NEGÓCIO PRECISA CRESCER', text: `A ${state.career.name} tem clientes, mas precisa de uma decisão.`, actions: [{ id: 'advertise', label: 'INVESTIR EM PROPAGANDA' }, { id: 'save', label: 'GUARDAR DINHEIRO' }] },
      { title: 'CHEGOU UMA PROPOSTA', text: 'Um fornecedor ofereceu produtos mais baratos. Pode dar certo ou dar problema.', actions: [{ id: 'supplier', label: 'ACEITAR A PROPOSTA' }, { id: 'safe', label: 'ESCOLHER O SEGURO' }] },
      { title: 'A EQUIPE ESTÁ CANSADA', text: 'Cuidar das pessoas pode melhorar sua empresa e sua felicidade.', actions: [{ id: 'team', label: 'CUIDAR DA EQUIPE' }, { id: 'work-hard', label: 'TRABALHAR MAIS' }] },
    ];
  }

  function applyChoice(id) {
    const career = state.career;
    const changes = {
      study: { money: -career.study, assets: 180, happiness: -5 }, balance: { money: -Math.round(career.study * .6), assets: 100, happiness: 5 }, internship: { money: 380, assets: 160, happiness: 3 }, focus: { money: -200, assets: 260, happiness: -2 },
      'work-hard': { money: career.income + 340, assets: 300, happiness: -7 }, 'balance-work': { money: career.income, assets: 180, happiness: 7 }, specialize: { money: career.income - 500, assets: 440, happiness: 2 }, save: { money: career.income, assets: 240, happiness: 3 },
      advertise: { money: career.income - 280, assets: 620, happiness: 4 }, supplier: { money: career.income + 530, assets: 420, happiness: -3 }, safe: { money: career.income + 150, assets: 270, happiness: 5 }, team: { money: career.income - 130, assets: 440, happiness: 10 },
    };
    const change = id === 'supplier' && Math.random() < 0.3 ? { money: -1050, assets: -360, happiness: -12 } : changes[id];
    state.money += change.money;
    state.assets += change.assets;
    state.happiness = Math.max(0, Math.min(100, state.happiness + change.happiness));
    state.year++;
    state.age += state.age < 23 && state.path === 'faculty' ? 1 : 2;
    if (state.children === 0 && state.age >= 28 && state.year >= 4) state.children = 1;
    else if (state.children === 1 && state.age >= 42 && state.year % 3 === 0) state.children = 2;
    updateDashboard();
    createYearEvent();
  }

  function finishLife() {
    const total = state.money + state.assets;
    const outcome = state.money < 0 ? 'FALÊNCIA' : total >= 75000 ? 'VIDA PRÓSPERA' : total >= 25000 ? 'VIDA CONFORTÁVEL' : 'VIDA SIMPLES E HONESTA';
    ui.finalKicker.textContent = `AOS ${state.age} ANOS`;
    ui.finalTitle.textContent = outcome;
    ui.finalText.textContent = state.children ? `${state.name}, você construiu uma história e pode deixar uma herança para ${state.children} filho${state.children > 1 ? 's' : ''}.` : `${state.name}, você terminou sua jornada com as escolhas que fez pelo caminho.`;
    ui.finalStats.innerHTML = `<div class="final-stat">DINHEIRO<strong>${money(state.money)}</strong></div><div class="final-stat">PATRIMÔNIO<strong>${money(state.assets)}</strong></div><div class="final-stat">FELICIDADE<strong>${Math.round(state.happiness)}%</strong></div><div class="final-stat">FAMÍLIA<strong>${state.children ? `${state.children} FILHO${state.children > 1 ? 'S' : ''}` : 'SEM FILHOS'}</strong></div>`;
    ui.newLife.textContent = state.children ? 'CONTINUAR COM UM FILHO' : 'COMEÇAR NOVA VIDA';
    show('final');
  }

  ui.begin.addEventListener('click', () => show('setup'));
  ui.reset.addEventListener('click', () => { freshState(); ui.playerName.value = ''; setHome('family'); show('start'); });
  ui.setupContinue.addEventListener('click', beginLifeSetup);
  ui.homeChoices.addEventListener('click', (event) => { const button = event.target.closest('[data-home]'); if (button) setHome(button.dataset.home); });
  ui.starterChoices.addEventListener('click', (event) => { const button = event.target.closest('[data-starter]'); if (button) chooseStarterMoney(button.dataset.starter); });
  ui.back.addEventListener('click', () => show('path'));
  document.querySelectorAll('[data-path]').forEach((button) => button.addEventListener('click', () => selectPath(button.dataset.path)));
  ui.choices.addEventListener('click', (event) => { const button = event.target.closest('[data-career]'); if (button) selectCareer(button.dataset.career); });
  ui.actions.addEventListener('click', (event) => { const button = event.target.closest('[data-action]'); if (button) applyChoice(button.dataset.action); });
  ui.newLife.addEventListener('click', () => {
    const inheritance = state.children ? Math.max(0, Math.floor((state.money + state.assets) * 0.55)) : 0;
    const parentName = state.name;
    freshState(inheritance);
    if (inheritance) state.name = `FILHO(A) DE ${parentName}`.slice(0, 16);
    show(inheritance ? 'path' : 'start');
  });

  freshState();
  setHome('family');
})();
