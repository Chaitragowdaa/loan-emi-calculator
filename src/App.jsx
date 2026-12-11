
import React, { useMemo, useState } from "react";

const money = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

function calculateEMI(principal, annualRate, years) {
  const months = years * 12;
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / months;
  }

  const factor = Math.pow(1 + monthlyRate, months);

  return (
    (principal * monthlyRate * factor) /
    (factor - 1)
  );
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");

  const errors = useMemo(() => {
    const result = {};

    const p = Number(amount);
    const r = Number(rate);
    const y = Number(tenure);

    if (!amount.trim() || !Number.isFinite(p) || p <= 0) {
      result.amount = "Enter a valid loan amount greater than 0.";
    } else if (p > 1000000000) {
      result.amount = "Maximum loan amount is ₹1,000 crore.";
    }

    if (!rate.trim() || !Number.isFinite(r) || r < 0) {
      result.rate = "Enter a valid interest rate.";
    } else if (r > 100) {
      result.rate = "Interest rate cannot exceed 100%.";
    }

    if (!tenure.trim() || !Number.isInteger(y) || y <= 0) {
      result.tenure = "Enter tenure in whole years.";
    } else if (y > 50) {
      result.tenure = "Maximum tenure is 50 years.";
    }

    return result;
  }, [amount, rate, tenure]);

  const calculation = useMemo(() => {
    if (Object.keys(errors).length > 0) {
      return null;
    }

    const principal = Number(amount);
    const years = Number(tenure);
    const months = years * 12;

    const emi = calculateEMI(
      principal,
      Number(rate),
      years
    );

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    return {
      emi,
      totalPayment,
      totalInterest,
      months,
    };
  }, [amount, rate, tenure, errors]);

  return (
    <main className="page">
      <section className="calculator">

        <div className="intro">
          <span className="eyebrow">
            PLAN YOUR REPAYMENTS
          </span>

          <h1>Loan EMI Calculator</h1>

          <p>
            Enter your loan details to estimate your monthly payment.
          </p>
        </div>

        <div className="content">

          <form
            className="fields"
            onSubmit={(e) => e.preventDefault()}
            noValidate
          >

            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>

              <input
                id="amount"
                type="number"
                min="1"
                max="1000000000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                aria-invalid={Boolean(errors.amount)}
              />

              {errors.amount && (
                <small className="error">{errors.amount}</small>
              )}
            </div>

            <div className="field">
              <label htmlFor="rate">
                Annual interest rate (%)
              </label>

              <input
                id="rate"
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                aria-invalid={Boolean(errors.rate)}
              />

              {errors.rate && (
                <small className="error">{errors.rate}</small>
              )}
            </div>

            <div className="field">
              <label htmlFor="tenure">
                Loan tenure (years)
              </label>

              <input
                id="tenure"
                type="number"
                min="1"
                max="50"
                step="1"
                value={tenure}
                onChange={(e) => setTenure(e.target.value)}
                aria-invalid={Boolean(errors.tenure)}
              />

              {errors.tenure && (
                <small className="error">{errors.tenure}</small>
              )}

              <small className="hint">
                Enter a whole number between 1 and 50.
              </small>
            </div>

          </form>

          <section className="results" aria-live="polite">

            <div className="result-heading">
              <span className="result-label">
                YOUR MONTHLY EMI
              </span>

              <strong className="emi">
                {calculation
                  ? money.format(calculation.emi)
                  : "—"}
              </strong>

              <span className="subtext">
                Estimated monthly repayment
              </span>
            </div>

            <div className="breakdown">

              <div className="summary-row">
                <span>Total interest</span>
                <strong>
                  {calculation
                    ? money.format(calculation.totalInterest)
                    : "—"}
                </strong>
              </div>

              <div className="summary-row">
                <span>Total payment</span>
                <strong>
                  {calculation
                    ? money.format(calculation.totalPayment)
                    : "—"}
                </strong>
              </div>

              <div className="summary-row">
                <span>Number of instalments</span>
                <strong>
                  {calculation
                    ? `${calculation.months} months`
                    : "—"}
                </strong>
              </div>

            </div>

            {!calculation && (
              <p className="validation-note">
                Fix the highlighted fields to see your EMI.
              </p>
            )}

          </section>
        </div>

        <p className="disclaimer">
          This is an estimate for learning purposes. Actual loan
          costs may vary based on lender fees, compounding and
          other terms.
        </p>

      </section>
    </main>
  );
}
