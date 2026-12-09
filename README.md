# Loan EMI Calculator

A responsive loan calculator built with React and Tailwind CSS to calculate Equated Monthly Installments (EMI), total interest, and total repayment in real time.

## Live Demo

[View Live Application](https://loan-emi-calculator-gold.vercel.app/)

## Features

- Real-time EMI calculation with zero-interest loan support
- Loan tenure selection in months or years
- Input validation with amount, interest rate, and tenure limits
- INR currency formatting and visual repayment breakdown
- Clear All functionality with automatic input focus
- Responsive glassmorphism UI
- Reusable React components and separate calculation logic

## Tech Stack

React · JavaScript (ES6+) · Tailwind CSS v4 · Vite

## Getting Started

From the project root, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal.

To create a production build:

```bash
npm run build
```

## Project Structure

src/
├── components/
│   ├── LoanEmiCalculator.jsx
│   ├── LoanForm.jsx
│   ├── NumberField.jsx
│   ├── TenureField.jsx
│   ├── LoanResults.jsx
│   └── RepaymentChart.jsx
├── utils/
│   └── calculateEmi.js
├── App.jsx
├── index.css
└── main.jsx
```

## Calculation

EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

- P: Principal loan amount
- r: Monthly interest rate (annual percentage rate / 1200)
- n: Tenure in months

For a zero-interest loan, EMI = P / n.

Total repayment = EMI × n; total interest = total repayment − P.
