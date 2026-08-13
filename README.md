![Daily Calculator Banner](BANNER.svg)

# 🧮 Smart Daily Calculator

> **Your all-in-one calculator for daily life** — Fast arithmetic, live currency conversion, GST calculations, and EMI planning in one beautiful, easy-to-use web app.

**[🌐 Live Demo](#run-locally) | [📥 Installation](#-installation-guide) | [🚀 Quick Start](#option-1-install-using-python-windows-mac-linux) | [📊 GitHub Repo](https://github.com/preetrajsingh740-source/raj26-)**

---

## ✨ Features at a Glance

- 🔢 **Arithmetic Calculator** – Addition, subtraction, multiplication, division, and percentages with a visual keypad
- 💱 **Live Currency Converter** – Real-time exchange rates using the Frankfurter API (EUR, USD, INR, and 40+ other currencies)
- 📊 **GST Calculator** – Calculate tax amounts and totals instantly
- 💰 **EMI Calculator** – Plan your loans with monthly payment breakdowns
- ✅ **Smart Permission Flow** – Review and confirm every calculation before it executes
- 🎨 **Premium UI** – Modern glassmorphic design with light/dark theme toggle
- 📱 **Fully Responsive** – Works perfectly on desktop, tablet, and mobile devices

---

## 📦 Installation Guide

### Prerequisites

You need one of the following installed on your system:
- **Python 3** (recommended, easiest)
- **Node.js** (alternative)
- Any modern web browser (Chrome, Firefox, Edge, Safari)

### Option 1: Install Using Python (Windows, Mac, Linux)

#### 1️⃣ Download the Project

**Windows (PowerShell):**
```powershell
# Go to your desired folder
cd Desktop

# Clone the repository
git clone https://github.com/preetrajsingh740-source/raj26-.git

# Navigate into the project
cd raj26-
```

**Mac/Linux (Terminal):**
```bash
cd ~/Desktop
git clone https://github.com/preetrajsingh740-source/raj26-.git
cd raj26-
```

#### 2️⃣ Start the Server

**Windows (PowerShell):**
```powershell
python -m http.server 8000
```

**Mac/Linux (Terminal):**
```bash
python3 -m http.server 8000
```

#### 3️⃣ Open in Browser

Click this link or type in your browser:
```
http://localhost:8000
```

---

### Option 2: Install Using Node.js (Windows, Mac, Linux)

#### 1️⃣ Download the Project

Follow the clone steps above (same for all systems).

#### 2️⃣ Start a Simple Server

**All Systems:**
```bash
npx http-server -p 8000
```

#### 3️⃣ Open in Browser

```
http://localhost:8000
```

---

### Option 3: Manual Installation (No Command Line)

1. Download the ZIP file from [GitHub](https://github.com/preetrajsingh740-source/raj26-)
2. Extract the folder to your Desktop
3. Double-click `index.html` to open in your default browser
   - ⚠️ Currency conversion may not work due to browser security restrictions
   - For full functionality, use Option 1 or 2

---

## 🎯 How to Use

### Calculator
1. Click on **Calculator** tab
2. Enter **Value 1** (use the keypad or type)
3. Select an **Operation** (+, −, ×, ÷, %)
4. Enter **Value 2**
5. Click **Next** → Review your calculation
6. ✅ Confirm and grant permission
7. See your instant result!

### Currency Converter
1. Click on **Currency** tab
2. Enter the **Amount**
3. Select **From Currency** (e.g., USD)
4. Select **To Currency** (e.g., INR)
5. Click **Next** → Review the conversion
6. ✅ Confirm and grant permission
7. Get live exchange rates instantly!

### GST & EMI Tools
1. Click on **Finance** tab
2. Enter your values (amount, rate, months)
3. Click **Calculate**
4. See breakdown with exact figures

---

## 📁 Project Structure

```
raj26-/
├── index.html        # Main app interface (calculator, currency, finance)
├── style.css         # Premium styling (themes, animations, responsive)
├── script.js         # Core logic (calculations, API calls, state management)
├── claculator.js     # Node.js console version (legacy)
├── README.md         # This file
└── .gitignore        # Git configuration
```

---

## 🎨 Customization

### Change Theme
- Click the **moon/sun icon** in the top-right corner to toggle between dark and light themes
- Your preference is saved automatically

### Modify Colors
Edit the CSS variables at the top of `style.css`:
```css
:root {
  --primary: #7c3aed;      /* Main accent color */
  --accent: #ff7e5f;       /* Highlight color */
  --success: #2dd4bf;      /* Success text color */
}
```

---

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| **Port 8000 already in use** | Use `python -m http.server 9000` (or any other port) |
| **"python not found" error** | Install Python from [python.org](https://www.python.org/downloads/) or use `py -m http.server 8000` on Windows |
| **Currency rates not loading** | Check your internet connection; the app requires live API access |
| **Calculations not showing** | Clear browser cache (Ctrl+Shift+Del) and refresh |
| **App won't open** | Make sure the server is running in terminal and try a fresh browser tab |

---

## 📊 API Information

- **Currency Rates:** [Frankfurter API](https://www.frankfurter.app/) (free, no authentication needed)
- **Update Frequency:** Real-time exchange rates
- **Supported Currencies:** 40+ major currencies (EUR, USD, GBP, INR, JPY, etc.)

---

## 📋 System Requirements

| Requirement | Details |
|-------------|---------|
| **OS** | Windows 10+, macOS 10.14+, Linux (any) |
| **Browser** | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| **RAM** | 100 MB minimum |
| **Internet** | Required for currency rates (optional for basic calculator) |
| **Disk Space** | ~500 KB |

---

## 🌐 Access Online (Coming Soon)

Once deployed to a hosting service, you'll be able to access the calculator from anywhere without needing to install anything locally!

---

## 📝 License

Free to use, modify, and share. No restrictions!

---

## 🤝 Contributing

Found a bug or have a feature idea? Feel free to:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

## 📞 Support

If you encounter any issues:
1. Check the **Troubleshooting** section above
2. Make sure you're using a modern browser
3. Verify your internet connection for currency rates
4. Try running the server again

---

**Made with ❤️ for daily use.**
