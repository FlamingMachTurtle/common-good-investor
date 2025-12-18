# Common Good Investor

<div align="center">
<img width="1200" height="475" alt="Common Good Investor Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

## Overview

**Common Good Investor** is an interactive web application that visualizes the power of ethical investing and compound interest. Inspired by the University of St. Thomas mission "All for the Common Good," this tool demonstrates how building wealth responsibly can create opportunities to make a meaningful impact on society.

The application allows users to:
- **Calculate compound interest** over customizable time periods with different investment strategies
- **Visualize investment growth** through interactive charts comparing investment returns vs. traditional savings
- **Explore ethical impact** using AI-powered analysis that suggests how accumulated wealth could be used for philanthropic purposes
- **Understand financial literacy** through an intuitive interface that makes complex financial concepts accessible

Built with modern web technologies including React, TypeScript, and Vite, the application integrates with Google's Gemini AI to provide personalized impact analysis based on investment parameters. The design incorporates University of St. Thomas branding and emphasizes the connection between financial growth and social responsibility.

### Key Features

- 📊 **Interactive Investment Calculator**: Adjust initial investment, monthly contributions, time horizon, and expected returns
- 📈 **Visual Growth Projections**: Real-time charts showing investment growth over time with comparison to savings accounts
- 🤖 **AI-Powered Impact Analysis**: Get personalized suggestions on how accumulated wealth could support the common good
- 🎨 **Modern, Responsive UI**: Clean, accessible interface built with React and Tailwind CSS
- ⚡ **Fast Performance**: Optimized with Vite for quick load times and smooth interactions

### Technology Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS (inline styles)
- **Charts**: Recharts
- **Icons**: Lucide React
- **AI Integration**: Google Gemini API
- **Language**: TypeScript

## Installation Instructions

### Prerequisites

Before installing, ensure you have the following installed on your system:

- **Node.js** (version 18 or higher recommended)
  - You can download Node.js from [nodejs.org](https://nodejs.org/)
  - Verify installation by running `node --version` in your terminal

- **npm** (comes with Node.js)
  - Verify installation by running `npm --version` in your terminal

- **Google Gemini API Key** (required for impact analysis feature)
  - Obtain an API key from [Google AI Studio](https://ai.google.dev/)
  - The free tier provides sufficient quota for development and testing

### Step-by-Step Installation

1. **Clone or download the repository**
   ```bash
   git clone <repository-url>
   cd common-good-investor
   ```
   
   Or if you already have the project files, navigate to the project directory:
   ```bash
   cd common-good-investor
   ```

2. **Install project dependencies**
   ```bash
   npm install
   ```
   
   This will install all required packages including React, TypeScript, Vite, and other dependencies listed in `package.json`.

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory of the project:
   ```bash
   touch .env.local
   ```
   
   Add your Gemini API key to the file:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```
   
   **Important**: 
   - Replace `your_api_key_here` with your actual Gemini API key
   - Never commit `.env.local` to version control (it should be in `.gitignore`)
   - The API key is required for the impact analysis feature to work

4. **Verify installation**
   
   Check that all dependencies were installed correctly:
   ```bash
   npm list --depth=0
   ```

## Usage Instructions

### Running the Application Locally

1. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The application will start on `http://localhost:3000` (or another port if 3000 is occupied).

2. **Open in your browser**
   
   Navigate to the URL shown in your terminal (typically `http://localhost:3000`).

3. **Using the Investment Calculator**
   
   - **Initial Amount**: Enter your starting investment amount (default: $5,000)
   - **Monthly Contribution**: Set how much you'll invest each month (default: $500)
   - **Years**: Choose your investment time horizon (default: 30 years)
   - **Interest Rate**: Adjust the expected annual return percentage (default: 7.5%)
   - **Portfolio Type**: Select from:
     - Conservative (Bonds/Stable)
     - Balanced (Index Funds/Mix)
     - Aggressive (Growth Stocks)
     - Ethical/ESG (Sustainable Growth)
   
   As you adjust these parameters, the chart and statistics update in real-time.

4. **Viewing Results**
   
   - **Stats Cards**: See your projected total value, comparison to savings, and impact dividend
   - **Growth Chart**: Visualize how your investment grows over time compared to a traditional savings account
   - **Impact Analysis**: Click "Refresh Impact Analysis" to get AI-generated suggestions on how your accumulated wealth could be used for the common good
   
   The impact analysis includes:
   - An inspiring message connecting wealth to social impact
   - Three specific, realistic examples of philanthropic opportunities
   - A sustainability impact score based on your portfolio type

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist/` directory. You can preview the production build locally with:

```bash
npm run preview
```

### Troubleshooting

**Issue: API key not working**
- Verify your `.env.local` file is in the root directory
- Ensure the variable is named exactly `GEMINI_API_KEY`
- Check that your API key is valid and has available quota
- Restart the development server after adding/changing the API key

**Issue: Port already in use**
- The app will automatically try the next available port
- Or specify a different port: `npm run dev -- --port 3001`

**Issue: Dependencies not installing**
- Try deleting `node_modules` and `package-lock.json`, then run `npm install` again
- Ensure you're using a compatible Node.js version (18+)

**Issue: Impact analysis not loading**
- Check your browser's console for error messages
- Verify your API key is correctly set in `.env.local`
- The feature requires an internet connection to call the Gemini API

## Project Structure

```
common-good-investor/
├── components/          # React components
│   ├── Calculator.tsx   # Investment parameter inputs
│   ├── Chart.tsx        # Growth visualization
│   ├── ImpactPanel.tsx  # AI impact analysis display
│   └── Icons.tsx        # Icon components
├── services/            # External service integrations
│   └── geminiService.ts # Google Gemini API client
├── App.tsx              # Main application component
├── index.tsx            # Application entry point
├── types.ts             # TypeScript type definitions
├── vite.config.ts       # Vite configuration
├── tsconfig.json        # TypeScript configuration
├── package.json         # Project dependencies and scripts
└── README.md           # This file
```

## Contributing

This project was created as part of coursework at the University of St. Thomas. If you're interested in contributing or have suggestions for improvements, please feel free to open an issue or submit a pull request.

## License

This project is created for educational purposes as part of coursework at the University of St. Thomas.

## Acknowledgments

- Inspired by the University of St. Thomas mission: "All for the Common Good"
- Built with React, TypeScript, and Vite
- AI-powered impact analysis powered by Google Gemini
- Icons provided by Lucide React

---

**Note**: This tool is for educational purposes only. Investment returns are estimates based on historical averages and are not guaranteed. The "Common Good" impact examples are AI-generated suggestions for inspiration and should not be considered financial or legal advice.
