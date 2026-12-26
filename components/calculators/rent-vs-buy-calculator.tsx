"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { rentBuyChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo, useState } from "react";
import {
  CalculatorActions,
  CalculatorFrame,
} from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField } from "@/components/inputs/fields";
import { EmptyResults } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import { calculateRentVsBuy } from "@/lib/calculators/rent-vs-buy";
import { formatMoney } from "@/lib/format";
import { AVERAGE_MORTGAGE_RATE, mortgageRateHint } from "@/lib/rates";
import { percentFieldMessage, rateFieldMessage } from "@/lib/validation";

const defaults = {
  homePrice: 400000,
  downPaymentPercent: 20,
  mortgageRatePercent: AVERAGE_MORTGAGE_RATE,
  loanTermYears: 30,
  annualPropertyTax: 4800,
  annualInsurance: 2000,
  annualMaintenance: 4000,
  closingCostPercent: 3,
  sellingCostPercent: 6,
  appreciationPercent: 3,
  monthlyRent: 2200,
  rentIncreasePercent: 3.5,
  monthlyRenterInsurance: 20,
  investmentReturnPercent: 7,
  yearsToStay: 10,
};

export function RentVsBuyCalculator() {
  const { calculate } = useCalculatorFlow();
  const [homePrice, setHomePrice] = useState(defaults.homePrice);
  const [downPaymentPercent, setDownPaymentPercent] = useState(
    defaults.downPaymentPercent,
  );
  const [mortgageRatePercent, setMortgageRatePercent] = useState(
    defaults.mortgageRatePercent,
  );
  const [loanTermYears, setLoanTermYears] = useState(defaults.loanTermYears);
  const [annualPropertyTax, setAnnualPropertyTax] = useState(
    defaults.annualPropertyTax,
  );
  const [annualInsurance, setAnnualInsurance] = useState(
    defaults.annualInsurance,
  );
  const [annualMaintenance, setAnnualMaintenance] = useState(
    defaults.annualMaintenance,
  );
  const [closingCostPercent, setClosingCostPercent] = useState(
    defaults.closingCostPercent,
  );
  const [sellingCostPercent, setSellingCostPercent] = useState(
    defaults.sellingCostPercent,
  );
  const [appreciationPercent, setAppreciationPercent] = useState(
    defaults.appreciationPercent,
  );
  const [monthlyRent, setMonthlyRent] = useState(defaults.monthlyRent);
  const [rentIncreasePercent, setRentIncreasePercent] = useState(
    defaults.rentIncreasePercent,
  );
  const [monthlyRenterInsurance, setMonthlyRenterInsurance] = useState(
    defaults.monthlyRenterInsurance,
  );
  const [investmentReturnPercent, setInvestmentReturnPercent] = useState(
    defaults.investmentReturnPercent,
  );
  const [yearsToStay, setYearsToStay] = useState(defaults.yearsToStay);
  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() => calculateRentVsBuy({
        homePrice,
        downPaymentPercent,
        mortgageRatePercent,
        monthlyRent,
        appreciationPercent,
        investmentReturnPercent,
        rentIncreasePercent,
        loanTermYears,
        annualPropertyTax,
        annualInsurance,
        annualMaintenance,
        closingCostPercent,
        sellingCostPercent,
        monthlyRenterInsurance,
        yearsToStay,
      })),
    [
      homePrice,
      downPaymentPercent,
      mortgageRatePercent,
      monthlyRent,
      appreciationPercent,
      investmentReturnPercent,
      rentIncreasePercent,
      loanTermYears,
      annualPropertyTax,
      annualInsurance,
      annualMaintenance,
      closingCostPercent,
      sellingCostPercent,
      monthlyRenterInsurance,
      yearsToStay,
    ],
  );
  const rateMessage = rateFieldMessage(mortgageRatePercent);

  useSharedInputs({
                homePrice,
                downPaymentPercent,
                mortgageRatePercent,
                loanTermYears,
                annualPropertyTax,
                annualInsurance,
                annualMaintenance,
                closingCostPercent,
                sellingCostPercent,
                appreciationPercent,
                monthlyRent,
                rentIncreasePercent,
                monthlyRenterInsurance,
                investmentReturnPercent,
                yearsToStay,
              }, (shared) => { setHomePrice(shared.homePrice); setDownPaymentPercent(shared.downPaymentPercent); setMortgageRatePercent(shared.mortgageRatePercent); setLoanTermYears(shared.loanTermYears); setAnnualPropertyTax(shared.annualPropertyTax); setAnnualInsurance(shared.annualInsurance); setAnnualMaintenance(shared.annualMaintenance); setClosingCostPercent(shared.closingCostPercent); setSellingCostPercent(shared.sellingCostPercent ?? defaults.sellingCostPercent); setAppreciationPercent(shared.appreciationPercent); setMonthlyRent(shared.monthlyRent); setRentIncreasePercent(shared.rentIncreasePercent); setMonthlyRenterInsurance(shared.monthlyRenterInsurance); setInvestmentReturnPercent(shared.investmentReturnPercent); setYearsToStay(shared.yearsToStay); });

  const chartModel = useMemo(() => result ? rentBuyChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar
              slug="rent-vs-buy"
              payload={{
                homePrice,
                downPaymentPercent,
                mortgageRatePercent,
                loanTermYears,
                annualPropertyTax,
                annualInsurance,
                annualMaintenance,
                closingCostPercent,
                sellingCostPercent,
                appreciationPercent,
                monthlyRent,
                rentIncreasePercent,
                monthlyRenterInsurance,
                investmentReturnPercent,
                yearsToStay,
              }}
            />}
      title="Rent vs Buy Calculator"
      description={calculators["rent-vs-buy"].subtitle}
      formTitle="Your numbers"
      inputs={
        <div className="space-y-5">
          <details className="input-group" open>
            <summary>Buying</summary>
            <NumberField
              id="price"
              label="Home price"
              prefix="$"
              value={homePrice}
              onChange={setHomePrice}
            />
            <NumberField
              id="down"
              label="Down payment"
              suffix="%"
              value={downPaymentPercent}
              onChange={setDownPaymentPercent}
            />
            <NumberField
              id="mrate"
              label="Mortgage rate"
              suffix="%"
              step="0.01"
              value={mortgageRatePercent}
              onChange={setMortgageRatePercent}
              hint={mortgageRateHint}
              error={rateMessage.error}
              warning={rateMessage.warning}
            />
            <NumberField
              id="term"
              label="Loan length"
              suffix="years"
              value={loanTermYears}
              onChange={setLoanTermYears}
            />
          </details>
          <details className="input-group">
            <summary>Costs of owning</summary>
            <NumberField
              id="tax"
              label="Property tax a year"
              prefix="$"
              value={annualPropertyTax}
              onChange={setAnnualPropertyTax}
            />
            <NumberField
              id="ins"
              label="Home insurance a year"
              prefix="$"
              value={annualInsurance}
              onChange={setAnnualInsurance}
            />
            <NumberField
              id="maint"
              label="Repairs and upkeep a year"
              prefix="$"
              value={annualMaintenance}
              onChange={setAnnualMaintenance}
            />
            <NumberField
              id="close"
              label="Closing costs"
              suffix="%"
              step="0.1"
              value={closingCostPercent}
              onChange={setClosingCostPercent}
              hint="Paid when you buy"
            />
            <NumberField
              id="sell"
              label="Selling costs"
              suffix="%"
              step="0.5"
              value={sellingCostPercent}
              onChange={setSellingCostPercent}
              hint="Paid when you sell, mostly agent fees"
            />
            <NumberField
              id="appr"
              label="Home value goes up by"
              suffix="% a year"
              step="0.5"
              value={appreciationPercent}
              onChange={setAppreciationPercent}
              {...percentFieldMessage(appreciationPercent, 15, "This")}
            />
          </details>
          <details className="input-group" open>
            <summary>Renting</summary>
            <NumberField
              id="rent"
              label="Monthly rent"
              prefix="$"
              value={monthlyRent}
              onChange={setMonthlyRent}
            />
            <NumberField
              id="rinc"
              label="Rent goes up by"
              suffix="% a year"
              step="0.5"
              value={rentIncreasePercent}
              onChange={setRentIncreasePercent}
            />
            <NumberField
              id="rins"
              label="Renters insurance a month"
              prefix="$"
              value={monthlyRenterInsurance}
              onChange={setMonthlyRenterInsurance}
            />
          </details>
          <details className="input-group" open>
            <summary>How long, and investing</summary>
            <NumberField
              id="stay"
              label="Years you plan to stay"
              suffix="years"
              value={yearsToStay}
              onChange={setYearsToStay}
            />
            <NumberField
              id="inv"
              label="Investments grow by"
              suffix="% a year"
              step="0.5"
              value={investmentReturnPercent}
              onChange={setInvestmentReturnPercent}
              {...percentFieldMessage(
                investmentReturnPercent,
                15,
                "This",
              )}
            />
          </details>
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setHomePrice(defaults.homePrice);
              setDownPaymentPercent(defaults.downPaymentPercent);
              setMortgageRatePercent(defaults.mortgageRatePercent);
              setLoanTermYears(defaults.loanTermYears);
              setAnnualPropertyTax(defaults.annualPropertyTax);
              setAnnualInsurance(defaults.annualInsurance);
              setAnnualMaintenance(defaults.annualMaintenance);
              setClosingCostPercent(defaults.closingCostPercent);
              setSellingCostPercent(defaults.sellingCostPercent);
              setAppreciationPercent(defaults.appreciationPercent);
              setMonthlyRent(defaults.monthlyRent);
              setRentIncreasePercent(defaults.rentIncreasePercent);
              setMonthlyRenterInsurance(defaults.monthlyRenterInsurance);
              setInvestmentReturnPercent(defaults.investmentReturnPercent);
              setYearsToStay(defaults.yearsToStay);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="rent-vs-buy"
          />
        ) : (
          <>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-medium">{`What you’d have after ${result.yearsToStay} years`}</p>
              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-muted">{result.difference > 0 ? <>If you buy<AheadBadge /></> : "If you buy"}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight">{formatMoney(result.buyAtHorizon)}</dd>
                  <dd className="mt-1 text-xs text-muted">From selling the home, after paying off the loan</dd>
                </div>
                <div>
                  <dt className="text-sm text-muted">{result.difference < 0 ? <>If you rent<AheadBadge /></> : "If you rent"}</dt>
                  <dd className="mt-2 text-3xl font-semibold tracking-tight">{formatMoney(result.rentAtHorizon)}</dd>
                  <dd className="mt-1 text-xs text-muted">From investing the money you didn’t put into a home</dd>
                </div>
              </dl>
              <p className="mt-6 border-t border-border pt-5 text-base font-medium" aria-live="polite">
                {result.difference === 0
                  ? `Buying and renting come out about even after ${result.yearsToStay} years.`
                  : `${result.difference > 0 ? "Buying" : "Renting"} comes out ahead by ${formatMoney(Math.abs(result.difference))} after ${result.yearsToStay} years.`}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">
                {result.breakevenYear ? `Buying gets ahead around year ${result.breakevenYear}.` : "Buying doesn’t get ahead within 30 years."}
              </p>
            </div>
            <InteractiveChart model={chartModel!} />
            <ResultDetailSection
              title="What you’d pay"
              description={`Over ${result.yearsToStay} years. Some of the mortgage money comes back when you sell.`}
            >
              <ResultDataTable
                caption="What you’d pay"
                columns={[
                  { key: "label", label: "Item" },
                  { key: "buy", label: "Buying" },
                  { key: "rent", label: "Renting" },
                ]}
                rows={[
                  ...result.costRows.filter((row) => row.label !== "Invested upfront difference").map((row) => ({
                    key: row.label,
                    cells: {
                      label: row.label,
                      buy: row.buy ? moneyCell(row.buy, false) : "—",
                      rent: row.rent ? moneyCell(row.rent, false) : "—",
                    },
                  })),
                  {
                    key: "total",
                    // Sum the whole-dollar rows shown above so the total always matches them.
                    cells: {
                      label: "Total",
                      buy: moneyCell(result.costRows.filter((row) => row.label !== "Invested upfront difference").reduce((sum, row) => sum + Math.round(row.buy), 0), false),
                      rent: moneyCell(result.costRows.filter((row) => row.label !== "Invested upfront difference").reduce((sum, row) => sum + Math.round(row.rent), 0), false),
                    },
                  },
                ]}
              />
            </ResultDetailSection>
          </>
        )
      }
    />
  );
}

/** Visual "Ahead" pill; screen readers hear ", ahead" as part of the term. */
function AheadBadge() {
  return (
    <>
      <span className="sr-only">{", ahead"}</span>
      <span aria-hidden="true" className="ml-2 rounded-full bg-positive-soft px-2 py-0.5 text-xs font-medium text-positive">Ahead</span>
    </>
  );
}
