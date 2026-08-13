const readline = require('readline');
const https = require('https');

const CURRENCIES = ['USD', 'EUR', 'GBP', 'JPY', 'AUD', 'CAD', 'INR', 'PKR', 'AED', 'SAR', 'CNY', 'BDT'];

function formatNumber(value) {
  if (!Number.isFinite(value)) return 'Invalid number';
  return Number(value).toLocaleString(undefined, {
    maximumFractionDigits: 4
  });
}

function calculate(num1, operator, num2) {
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

function parseExpression(input) {
  const trimmed = String(input).trim();

  if (!trimmed || trimmed.toLowerCase() === 'exit' || trimmed.toLowerCase() === 'back') {
    return null;
  }

  const match = trimmed.match(/^([-+]?\d*\.?\d+)\s*([+\-*/%])\s*([-+]?\d*\.?\d+)$/);

  if (!match) {
    throw new Error('Invalid format. Use: number operator number, e.g. 25 * 4');
  }

  const num1 = parseFloat(match[1]);
  const operator = match[2];
  const num2 = parseFloat(match[3]);

  if (Number.isNaN(num1) || Number.isNaN(num2)) {
    throw new Error('Please enter valid numbers.');
  }

  return { num1, operator, num2 };
}

function expressionResult(input) {
  const expression = parseExpression(input);

  if (!expression) {
    return 'Goodbye!';
  }

  const result = calculate(expression.num1, expression.operator, expression.num2);
  return `Result: ${result}`;
}

function requestJson(url) {
  if (globalThis.fetch) {
    return fetch(url).then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    });
  }

  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode >= 400) {
          reject(new Error(`Request failed with status ${res.statusCode}`));
          return;
        }

        let data = '';
        res.on('data', (chunk) => {
          data += chunk;
        });
        res.on('end', () => {
          try {
            resolve(JSON.parse(data));
          } catch (error) {
            reject(error);
          }
        });
      })
      .on('error', reject);
  });
}

async function fetchLatestRates(baseCurrency = 'USD') {
  const data = await requestJson(`https://api.frankfurter.app/latest?from=${encodeURIComponent(baseCurrency)}`);

  if (!data || !data.rates) {
    throw new Error('Could not fetch latest exchange rates.');
  }

  return data.rates;
}

async function convertCurrency(amount, fromCurrency, toCurrency) {
  const normalizedFrom = String(fromCurrency).toUpperCase();
  const normalizedTo = String(toCurrency).toUpperCase();

  if (normalizedFrom === normalizedTo) {
    return Number(amount);
  }

  const rates = await fetchLatestRates(normalizedFrom);
  const rate = rates[normalizedTo];

  if (rate === undefined) {
    throw new Error(`Currency ${normalizedTo} is not available in the latest rate feed.`);
  }

  return Number(amount) * Number(rate);
}

async function showCurrencyRates() {
  try {
    const rates = await fetchLatestRates('USD');
    console.log('\nLatest exchange rates (relative to USD):');
    CURRENCIES.forEach((currency) => {
      const rate = rates[currency];
      if (rate) {
        console.log(`${currency}: ${formatNumber(rate)}`);
      }
    });
  } catch (error) {
    console.log('Unable to load live rates right now. Please try again later.');
  }
}

function createPrompt(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

async function runStandardCalculator() {
  console.log('\nDaily Calculator');
  console.log('Examples: 25 + 7, 120 / 8, 10 % 20');
  console.log('Type "back" to return to the main menu.\n');

  while (true) {
    const input = await createPrompt('Enter calculation: ');
    const cleaned = input.trim();

    if (!cleaned || cleaned.toLowerCase() === 'back') {
      return;
    }

    try {
      const parsed = parseExpression(cleaned);
      if (!parsed) {
        return;
      }
      const result = calculate(parsed.num1, parsed.operator, parsed.num2);
      console.log(`Answer: ${formatNumber(result)}`);
    } catch (error) {
      console.log(error.message);
    }
  }
}

async function runCurrencyCalculator() {
  console.log('\nCurrency Converter');
  console.log('Supported currencies:', CURRENCIES.join(', '));
  console.log('Type "back" at any input to return to the main menu.\n');

  while (true) {
    const amountInput = await createPrompt('Enter amount: ');
    const amountText = amountInput.trim();

    if (!amountText || amountText.toLowerCase() === 'back') {
      return;
    }

    const amount = Number(amountText);
    if (Number.isNaN(amount)) {
      console.log('Please enter a valid numeric amount.');
      continue;
    }

    const fromCurrency = await createPrompt('From currency (USD, EUR, INR, etc.): ');
    if (fromCurrency.trim().toLowerCase() === 'back') {
      return;
    }

    const toCurrency = await createPrompt('To currency: ');
    if (toCurrency.trim().toLowerCase() === 'back') {
      return;
    }

    try {
      const converted = await convertCurrency(amount, fromCurrency.trim(), toCurrency.trim());
      console.log(`Converted: ${formatNumber(amount)} ${fromCurrency.trim().toUpperCase()} = ${formatNumber(converted)} ${toCurrency.trim().toUpperCase()}`);
    } catch (error) {
      console.log(error.message);
    }
  }
}

async function mainMenu() {
  console.log('=== Smart Daily Calculator ===');
  console.log('1. Arithmetic calculator');
  console.log('2. Currency converter');
  console.log('3. Show latest USD rates');
  console.log('4. Exit');

  const choice = await createPrompt('\nChoose an option (1-4): ');

  switch (choice.trim()) {
    case '1':
      await runStandardCalculator();
      break;
    case '2':
      await runCurrencyCalculator();
      break;
    case '3':
      await showCurrencyRates();
      break;
    case '4':
    case 'exit':
    case 'e':
      console.log('Thank you for using the calculator.');
      return;
    default:
      console.log('Invalid option. Please choose 1, 2, 3, or 4.');
      break;
  }

  if (choice.trim() !== '4' && choice.trim().toLowerCase() !== 'exit' && choice.trim().toLowerCase() !== 'e') {
    console.log('\n');
    await mainMenu();
  }
}

if (require.main === module) {
  mainMenu().catch((error) => {
    console.error('Unexpected error:', error.message);
    process.exit(1);
  });
}

module.exports = {
  calculate,
  parseExpression,
  expressionResult,
  convertCurrency,
  formatNumber
};