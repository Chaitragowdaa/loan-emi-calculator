# Loan EMI Calculator

A small, responsive React web app that estimates a loan's monthly EMI, total interest and total repayment.

## Features
- Inputs for loan amount, annual interest rate and tenure in years.
- Live EMI calculation using the standard reducing-balance EMI formula.
- Validation for empty, negative, non-numeric and out-of-range values.
- Handles a 0% interest rate separately.
- Indian Rupee formatting and responsive layout.
- Accessible input labels and inline validation messages.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS recommended).
2. Download or clone this project.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Calculation

For a principal `P`, monthly interest rate `r` (annual rate divided by 12 and 100), and number of monthly instalments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

For a 0% interest rate, `EMI = P / n`.

Total interest is calculated as `(EMI × n) − P`.

## Notes
This is an estimate and does not include lender fees, insurance, taxes or other charges. Actual repayments can differ according to the lender's terms.
