"use client";

import { useMemo, useState } from "react";
import { InteractiveChart } from "@/components/charts/interactive-chart";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection } from "@/components/calculator/result-detail";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField } from "@/components/inputs/fields";
import { SegmentedControl } from "@/components/inputs/segmented";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { evaluateCalculation } from "@/lib/calculation-result";
import { calculators } from "@/lib/calculators/catalog";
import { calculateCreditCardPayoff, type CreditCardPlan } from "@/lib/calculators/credit-card-payoff";
import { addCalendarMonths } from "@/lib/calendar";
import { creditCardChart } from "@/lib/chart-data/adapters";
import { formatDurationLong, formatMoney } from "@/lib/format";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { formatMonthYear, useToday } from "@/lib/use-today";
import { rateFieldMessage } from "@/lib/validation";

const defaults = {
  mode: "fixed" as "minimum" | "fixed",
  balance: 5000,
  aprPercent: 22,
  monthlyPayment: 200,
};

const timeCell = (plan: CreditCardPlan) =>
  plan.status === "never" ? "Never" : plan.status === "too-long" ? "Over 100 years" : formatDurationLong(plan.months);
const interestCell = (plan: CreditCardPlan) => (plan.status === "paid-off" ? formatMoney(plan.interest) : "Keeps growing");

export function CreditCardPayoffCalculator() {
  const { calculate } = useCalculatorFlow();
  const [mode, setMode] = useState(defaults.mode);
  const [balance, setBalance] = useState(defaults.balance);
  const [aprPercent, setAprPercent] = useState(defaults.aprPercent);
  const [monthlyPayment, setMonthlyPayment] = useState(defaults.monthlyPayment);
  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() =>
        // An unused payment box should not block the minimum-only answer.
        calculateCreditCardPayoff({ mode, balance, aprPercent, monthlyPayment: mode === "fixed" ? monthlyPayment : 0 }),
      ),
    [mode, balance, aprPercent, monthlyPayment],
  );
  const payload = { mode, balance, aprPercent, monthlyPayment: mode === "fixed" || Number.isFinite(monthlyPayment) ? monthlyPayment : 0 };
  useSharedInputs(payload, (shared) => {
    setMode(shared.mode);
    setBalance(shared.balance);
    setAprPercent(shared.aprPercent);
    setMonthlyPayment(shared.monthlyPayment);
  });

  const today = useToday();
  const chartModel = useMemo(() => (result && balance > 0 ? creditCardChart(result) : null), [result, balance]);
  const rateMessage = rateFieldMessage(aprPercent, 40);
  const chosen = result?.chosen;
  const compare = result?.minimum.status === "paid-off" ? result.minimum : null;
  const payoffDate = today && addCalendarMonths(today, chosen && Number.isFinite(chosen.months) ? chosen.months : 0);
  const belowMinimum = result && mode === "fixed" && balance > 0 && monthlyPayment < result.firstMinimum - 0.005;
  const interestSaved = compare && chosen?.status === "paid-off" ? compare.interest - chosen.interest : null;
  const monthsSaved = compare && chosen?.status === "paid-off" ? compare.months - chosen.months : null;

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar slug="credit-card-payoff" payload={payload} />}
      title="Credit Card Payoff Calculator"
      description={calculators["credit-card-payoff"].subtitle}
      formTitle="Your card"
      inputs={
        <div className="space-y-4">
          <NumberField id="balance" label="Card balance" prefix="$" value={balance} onChange={setBalance} />
          <NumberField
            id="apr"
            label="APR"
            suffix="%"
            step="0.01"
            value={aprPercent}
            onChange={setAprPercent}
            hint="The yearly interest rate on your statement."
            error={rateMessage.error}
            warning={rateMessage.warning}
          />
          <div>
            <p className="mb-2 text-sm font-medium">How you’ll pay</p>
            <SegmentedControl
              label="How you’ll pay"
              value={mode}
              onChange={setMode}
              options={[
                { value: "fixed", label: "Set amount" },
                { value: "minimum", label: "Minimum only" },
              ]}
            />
          </div>
          {mode === "fixed" ? (
            <NumberField
              id="payment"
              label="Monthly payment"
              prefix="$"
              value={monthlyPayment}
              onChange={setMonthlyPayment}
              warning={belowMinimum ? `Your card will probably ask for at least ${formatMoney(Math.ceil(result.firstMinimum))} this month.` : undefined}
            />
          ) : null}
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setMode(defaults.mode);
              setBalance(defaults.balance);
              setAprPercent(defaults.aprPercent);
              setMonthlyPayment(defaults.monthlyPayment);
            }}
          />
        </div>
      }
      results={
        !result || !chosen ? (
          <EmptyResults slug="credit-card-payoff" />
        ) : balance === 0 ? (
          <HeroResult label="Paid off" value="Nothing to pay" tone="positive" />
        ) : (
          <>
            <HeroResult
              label="Paid off"
              value={
                chosen.status === "paid-off"
                  ? formatMonthYear(payoffDate, "long")
                  : chosen.status === "never" ? "Not at this payment" : "Over 100 years"
              }
              note={
                chosen.status === "never"
                  ? `Interest adds ${formatMoney(Math.ceil(result.firstInterest))} a month. Pay more than that and the balance starts to go down.`
                  : chosen.status === "too-long"
                    ? "Pay more each month to see a payoff date."
                    : `${formatDurationLong(chosen.months)} from now.`
              }
              tone={chosen.status === "paid-off" ? "positive" : "negative"}
              stats={
                mode === "minimum"
                  ? [
                      { label: "Your first payment", value: formatMoney(result.firstMinimum), note: chosen.months > 1 ? "It gets smaller as you pay the card down." : undefined },
                      { label: "Total interest you’ll pay", value: interestCell(chosen), tone: "negative" },
                    ]
                  : [
                      { label: "Total interest you’ll pay", value: interestCell(chosen) },
                      ...(interestSaved !== null && monthsSaved !== null && interestSaved > 0 && monthsSaved > 0
                        ? [
                            { label: "Saved, next to paying the minimum", value: formatMoney(interestSaved), tone: "positive" as const },
                            { label: "Done sooner by", value: formatDurationLong(monthsSaved), tone: "positive" as const },
                          ]
                        : []),
                    ]
              }
            />
            {chartModel ? <InteractiveChart model={chartModel} /> : null}
          </>
        )
      }
      analysis={
        result && balance > 0 ? (
          <ResultDetailSection title="What paying more does">
            <ResultDataTable
              caption="What paying more does"
              columns={[
                { key: "payment", label: "You pay" },
                { key: "time", label: "Paid off in" },
                { key: "interest", label: "Interest", tone: "interest" },
              ]}
              rows={result.options.map(({ payment, plan }) => ({
                key: payment === null ? "minimum" : String(payment),
                cells: {
                  payment: payment === null ? "Minimum only" : `${formatMoney(payment)} a month`,
                  time: timeCell(plan),
                  interest: interestCell(plan),
                },
              }))}
            />
          </ResultDetailSection>
        ) : null
      }
    />
  );
}
