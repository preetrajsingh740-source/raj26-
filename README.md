# Smart Daily Calculator

A premium calculator web app with daily-use arithmetic, live currency conversion, and finance tools in one polished interface.

## Features

- Arithmetic calculator with +, -, ×, ÷, and %
- Live currency converter using the Frankfurter exchange rate API
- GST calculator
- EMI calculator
- Multi-step confirmation and permission flow
- Responsive, modern UI with light/dark theme support

## Project Structure

- `index.html` – main app layout
- `style.css` – premium visual styling
- `script.js` – app logic and calculations
- `claculator.js` – Node-based console version

## Run Locally

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

The currency conversion uses live market rates, so values may change over time depending on the current exchange rate feed.
