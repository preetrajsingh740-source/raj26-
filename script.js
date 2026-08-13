const tabs = document.querySelectorAll('.tab-button');
const panels = document.querySelectorAll('.tab-panel');

const state = {
  tab: 'calculator',
  calcStep: 1,
  currencyStep: 1,
  activeCalculatorField: 'num1',
};

function setTab(tabName) {
  state.tab = tabName;

  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.tab === tabName);
  });

  panels.forEach((panel) => {
    panel.classList.toggle('active', panel.id === `${tabName}-panel`);
  });

  const activeSteps = document.querySelectorAll(`#${tabName}-panel .step`);
  activeSteps.forEach((step, index) => {
    const isActive = index === (tabName === 'calculator' ? state.calcStep - 1 : tabName === 'currency' ? state.currencyStep - 1 : 0);
    step.classList.toggle('is-active', isActive);
  });
}

function setActiveCalculatorField(fieldName) {
  state.activeCalculatorField = fieldName;

  document.querySelectorAll('.mini-btn[data-field]').forEach((button) => {
    button.classList.toggle('active', button.dataset.field === fieldName);
  });
}

function appendToActiveField(value) {
  const field = document.getElementById(state.activeCalculatorField === 'num1' ? 'calc-num1' : 'calc-num2');
  const current = field.value;

  if (value === '.' && current.includes('.')) {
    return;
  }

  field.value = current + value;
}

function clearActiveField() {
  const field = document.getElementById(state.activeCalculatorField === 'num1' ? 'calc-num1' : 'calc-num2');
  field.value = '';
}

function renderCalculatorSummary() {
  const num1 = document.getElementById('calc-num1').value;
  const num2 = document.getElementById('calc-num2').value;
  const operator = document.getElementById('calc-operator').value;
  const summary = document.getElementById('calc-summary');

  if (!num1 || !num2) {
    summary.textContent = 'Please enter both values before continuing.';
    return;
  }

  const operatorLabel = {
    '+': '+',
    '-': '-',
    '*': '×',
    '/': '÷',
    '%': '%',
  };

  summary.textContent = `${num1} ${operatorLabel[operator]} ${num2}`;
}

function renderCurrencySummary() {
  const amount = document.getElementById('currency-amount').value;
  const from = document.getElementById('currency-from').value;
  const to = document.getElementById('currency-to').value;
  const summary = document.getElementById('currency-summary');

  if (!amount) {
    summary.textContent = 'Please enter an amount before continuing.';
    return;
  }

  summary.textContent = `${amount} ${from} → ${to}`;
}

function calculateValue(num1, operator, num2) {
  switch (operator) {
    case '+':
      return num1 + num2;
    case '-':
      return num1 - num2;
    case '*':
      return num1 * num2;
    case '/':
      if (num2 === 0) {
        return 'Error: Division by zero';
      }
      return num1 / num2;
    case '%':
      return (num1 * num2) / 100;
    default:
      return 'Error: Invalid operator';
  }
}

function showStep(panelName, stepNumber) {
  const panel = document.getElementById(`${panelName}-panel`);
  const contents = panel.querySelectorAll('.step-content');
  const details = panel.querySelectorAll('.step');

  contents.forEach((content) => {
    content.classList.toggle('active', Number(content.dataset.step) === stepNumber);
  });

  details.forEach((detail, index) => {
    detail.classList.toggle('is-active', index === stepNumber - 1);
  });
}

function validatePermission(checkbox1, checkbox2) {
  return checkbox1.checked && checkbox2.checked;
}

function attachNextButtons() {
  document.querySelectorAll('[data-next]').forEach((button) => {
    button.addEventListener('click', () => {
      const panelName = button.dataset.next;
      const panel = document.getElementById(`${panelName}-panel`);
      const stepInputs = panel.querySelectorAll('.step-content.active input, .step-content.active select');
      let isValid = true;

      stepInputs.forEach((input) => {
        if (!input.checkValidity()) {
          isValid = false;
        }
      });

      if (!isValid) {
        stepInputs.forEach((input) => input.reportValidity());
        return;
      }

      if (panelName === 'calculator') {
        renderCalculatorSummary();
        state.calcStep = 2;
      } else {
        renderCurrencySummary();
        state.currencyStep = 2;
      }

      showStep(panelName, panelName === 'calculator' ? state.calcStep : state.currencyStep);
    });
  });

  document.querySelectorAll('[data-prev]').forEach((button) => {
    button.addEventListener('click', () => {
      const panelName = button.dataset.prev;
      const nextStep = panelName === 'calculator' ? Math.max(1, state.calcStep - 1) : Math.max(1, state.currencyStep - 1);

      if (panelName === 'calculator') {
        state.calcStep = nextStep;
      } else {
        state.currencyStep = nextStep;
      }

      showStep(panelName, nextStep);
    });
  });

  document.querySelectorAll('[data-reset]').forEach((button) => {
    button.addEventListener('click', () => {
      const panelName = button.dataset.reset;

      if (panelName === 'calculator') {
        document.getElementById('calculator-form').reset();
        state.calcStep = 1;
      } else {
        document.getElementById('currency-form').reset();
        state.currencyStep = 1;
      }

      showStep(panelName, 1);
    });
  });
}

document.getElementById('calc-submit').addEventListener('click', () => {
  const isApproved = validatePermission(
    document.getElementById('calc-confirm'),
    document.getElementById('calc-permission')
  );

  if (!isApproved) {
    alert('Please confirm the values and grant permission before calculating.');
    return;
  }

  const num1 = Number(document.getElementById('calc-num1').value);
  const num2 = Number(document.getElementById('calc-num2').value);
  const operator = document.getElementById('calc-operator').value;
  const result = calculateValue(num1, operator, num2);

  document.getElementById('calc-result').textContent = typeof result === 'number' ? Number(result).toLocaleString() : result;
  state.calcStep = 3;
  showStep('calculator', 3);
});

document.getElementById('currency-submit').addEventListener('click', async () => {
  const isApproved = validatePermission(
    document.getElementById('currency-confirm'),
    document.getElementById('currency-permission')
  );

  if (!isApproved) {
    alert('Please confirm the currency details and grant permission before converting.');
    return;
  }

  const amount = Number(document.getElementById('currency-amount').value);
  const from = document.getElementById('currency-from').value;
  const to = document.getElementById('currency-to').value;

  try {
    const response = await fetch(`https://api.frankfurter.app/latest?from=${from}`);
    const data = await response.json();

    if (!data.rates || !data.rates[to]) {
      throw new Error('Currency rate not available.');
    }

    const rate = data.rates[to];
    const converted = amount * rate;

    document.getElementById('currency-result').textContent = `${converted.toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
    document.getElementById('currency-rate-info').textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
    state.currencyStep = 3;
    showStep('currency', 3);
  } catch (error) {
    document.getElementById('currency-result').textContent = 'Rate unavailable';
    document.getElementById('currency-rate-info').textContent = 'Please try again later.';
    state.currencyStep = 3;
    showStep('currency', 3);
  }
});

document.getElementById('gst-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const amount = Number(document.getElementById('gst-amount').value);
  const rate = Number(document.getElementById('gst-rate').value);

  if (Number.isNaN(amount) || Number.isNaN(rate)) {
    document.getElementById('gst-result').textContent = 'Please enter valid values.';
    return;
  }

  const gstValue = amount * (rate / 100);
  const total = amount + gstValue;
  document.getElementById('gst-result').textContent = `GST: ₹${gstValue.toFixed(2)} | Total: ₹${total.toFixed(2)}`;
});

document.getElementById('emi-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const principal = Number(document.getElementById('loan-amount').value);
  const annualRate = Number(document.getElementById('loan-rate').value);
  const months = Number(document.getElementById('loan-months').value);

  if (Number.isNaN(principal) || Number.isNaN(annualRate) || Number.isNaN(months)) {
    document.getElementById('emi-result').textContent = 'Please enter valid loan details.';
    return;
  }

  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    const emi = principal / months;
    document.getElementById('emi-result').textContent = `EMI: ₹${emi.toFixed(2)} | Total: ₹${(emi * months).toFixed(2)}`;
    return;
  }

  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  const total = emi * months;
  document.getElementById('emi-result').textContent = `EMI: ₹${emi.toFixed(2)} | Total: ₹${total.toFixed(2)}`;
});

document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('theme-light');
  const button = document.getElementById('theme-toggle');
  button.textContent = document.body.classList.contains('theme-light') ? '☀️' : '🌙';
});

document.querySelectorAll('.mini-btn[data-field]').forEach((button) => {
  button.addEventListener('click', () => setActiveCalculatorField(button.dataset.field));
});

document.querySelectorAll('.calc-key').forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    const action = button.dataset.action;

    if (action === 'clear') {
      clearActiveField();
      return;
    }

    if (value) {
      appendToActiveField(value);
    }
  });
});

tabs.forEach((tab) => {
  tab.addEventListener('click', () => setTab(tab.dataset.tab));
});

attachNextButtons();
renderCalculatorSummary();
renderCurrencySummary();
setTab('calculator');
setActiveCalculatorField('num1');
