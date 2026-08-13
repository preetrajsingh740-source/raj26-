# Smart Daily Calculator

A modern web-based calculator with two main features:

- Arithmetic calculator for daily calculations
- Live currency converter using current exchange rates
- Multi-step confirmation flow for each action
- Attractive responsive UI with glassmorphism styling

## Features

- Addition, subtraction, multiplication, division, and percentage calculations
- Currency conversion using the Frankfurter exchange rate API
- Step-by-step permission form before processing
- Responsive layout for desktop and mobile devices
- Modern gradient design with a polished user interface

## Project structure

- `index.html` – main page layout
- `style.css` – styling and responsive design
- `script.js` – calculator and currency logic
- `claculator.js` – Node-based console version

## Run locally

Open the project folder in a terminal and start a local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

The currency converter uses live exchange rates from Frankfurter, so values update based on the latest available market data.
