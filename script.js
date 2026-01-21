
document.addEventListener('DOMContentLoaded', () => {
  const feedbackButton = document.getElementById('feedbackButton');
  const helpButton = document.getElementById('helpButton');
  const modal = document.getElementById('feedbackModal');
  const closeModalBtn = document.getElementById('closeModal');
  const form = document.getElementById('feedbackForm');
  const messageField = document.getElementById('message');


  function openModal() {
    modal.classList.add('show');
    modal.setAttribute('aria-hidden', 'false');
    messageField.focus();
  }


  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden', 'true');
    feedbackButton.focus();
  }

  feedbackButton.addEventListener('click', openModal);
  if (helpButton) {
    helpButton.addEventListener('click', openModal);
  }
  closeModalBtn.addEventListener('click', closeModal);

 
  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });


  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal.classList.contains('show')) {
      closeModal();
    }
  });

  
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = {
      subject: form.subject.value,
      message: form.message.value,
    };
    console.log(' Cообщение отправлено:', data);
   
    form.reset();
    alert('Спасибо за ваше сообщение! Мы ценим ваш отзыв.');
    closeModal();
  });

  const addCaseBtn = document.getElementById('addCaseBtn');
  const addCaseForm = document.getElementById('addCaseForm');
  const prisonerGrid = document.getElementById('prisonerGrid');

  if (addCaseBtn && addCaseForm && prisonerGrid) {
    // Переключение видимости формы по клику на кнопку
    addCaseBtn.addEventListener('click', () => {
      addCaseForm.classList.toggle('hidden');
    });

    // Обработка отправки формы добавления дела
    addCaseForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('caseName').value.trim();
      const crime = document.getElementById('caseCrime').value.trim();
      const security = document.getElementById('caseSecurity').value;
      const personality = document.getElementById('casePersonality').value.trim();

      if (!name || !crime || !personality) {
        return;
      }

      // Создание новой карточки дела
      const card = document.createElement('div');
      card.className = 'case-card';
      //  анимацию появления
      card.style.animation = 'fadeInUp 0.8s ease both';
      const title = document.createElement('h3');
      title.textContent = name;
      const pCrime = document.createElement('p');
      pCrime.innerHTML = `<strong>Преступление:</strong> ${crime}, ${security} категория безопасности.`;
      const pPersonality = document.createElement('p');
      pPersonality.innerHTML = `<strong>Личность:</strong> ${personality}`;
      card.appendChild(title);
      card.appendChild(pCrime);
      card.appendChild(pPersonality);
      prisonerGrid.appendChild(card);

      // Сброс формы и скрытие
      addCaseForm.reset();
      addCaseForm.classList.add('hidden');
    });
  }

  //  Финансовый расчёт 
  const financeForm = document.getElementById('financeForm');
  const financeResult = document.getElementById('financeResult');
  if (financeForm && financeResult) {
    financeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nPrisoners = parseFloat(document.getElementById('numPrisoners').value) || 0;
      const costPerPrisoner = parseFloat(document.getElementById('costPerPrisoner').value) || 0;
      const nStaff = parseFloat(document.getElementById('numStaff').value) || 0;
      const salaryPerStaff = parseFloat(document.getElementById('salaryPerStaff').value) || 0;
      const programCost = parseFloat(document.getElementById('programCost').value) || 0;

      // Общий расход в день: расход на заключённых + зарплата персонала + расходы на программы
      const dailyCost = nPrisoners * costPerPrisoner + nStaff * salaryPerStaff + programCost;
      const monthlyCost = dailyCost * 30;
      // Форматируем число  разделителями разрядов
      const formatted = monthlyCost.toLocaleString('ru-RU', { maximumFractionDigits: 2 });
      financeResult.textContent = `Предполагаемый ежемесячный расход: ${formatted} руб.`;
    });
  }
});