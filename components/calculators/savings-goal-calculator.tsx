"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { savingsChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { addCalendarMonths } from "@/lib/calendar";
import { useMemo, useState } from "react";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { ProgressBar } from "@/components/calculator/progress-bar";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { formatMonthYear, useToday } from "@/lib/use-today";
import { NumberField } from "@/components/inputs/fields";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import { calculateSavingsGoal, monthsToGoal } from "@/lib/calculators/savings-goal";
import { formatDurationLong, formatMoney } from "@/lib/format";
import { percentFieldMessage } from "@/lib/validation";

const defaults = {
  goalName: "House down payment",
  goalAmount: 50000,
  alreadySaved: 5000,
  years: 4,
  annualReturnPercent: 4,
};

export function SavingsGoalCalculator() {
  const { calculate } = useCalculatorFlow();
  const [goalName, setGoalName] = useState(defaults.goalName);
  const [goalAmount, setGoalAmount] = useState(defaults.goalAmount);
  const [alreadySaved, setAlreadySaved] = useState(defaults.alreadySaved);
  const [years, setYears] = useState(defaults.years);
  const [annualReturnPercent, setAnnualReturnPercent] = useState(defaults.annualReturnPercent);
  const { result, error } = useMemo(
    () => evaluateCalculation(() => calculateSavingsGoal({ goalAmount, alreadySaved, years, annualReturnPercent })),
    [goalAmount, alreadySaved, years, annualReturnPercent],
  );
  const today = useToday();
  const targetDate = today && Number.isFinite(years) ? addCalendarMonths(today, result ? Math.round(years * 12) : 0) : null;
  const whatIfPayment = Math.max(1000, Math.ceil(((result?.monthlyRequired ?? 0) + 100) / 100) * 100);
  const whatIfMonths = result ? monthsToGoal({ goalAmount, alreadySaved, years, annualReturnPercent }, whatIfPayment) : Infinity;
  const returnMessage = percentFieldMessage(annualReturnPercent, 15, "This");

  useSharedInputs({ goalName, goalAmount, alreadySaved, years, annualReturnPercent }, (shared) => { setGoalName(shared.goalName); setGoalAmount(shared.goalAmount); setAlreadySaved(shared.alreadySaved); setYears(shared.years); setAnnualReturnPercent(shared.annualReturnPercent); });

  const chartModel = useMemo(() => result ? savingsChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar slug="savings-goal" payload={{ goalName, goalAmount, alreadySaved, years, annualReturnPercent }} />}
      title="Savings Goal Calculator"
      description={calculators["savings-goal"].subtitle}
      formTitle="Your goal"
      inputs={
        <div className="space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium">What it’s for</span>
            <input
              value={goalName}
              onChange={(event) => setGoalName(event.target.value)}
              className="h-12 w-full rounded-xl border border-border bg-card px-3.5 text-base"
            />
          </label>
          <NumberField id="goal" label="Goal amount" prefix="$" value={goalAmount} onChange={setGoalAmount} />
          <NumberField id="saved" label="Already saved" prefix="$" value={alreadySaved} onChange={setAlreadySaved} />
          <NumberField id="years" label="Years until you need it" value={years} onChange={setYears} hint={targetDate ? `Around ${formatMonthYear(targetDate, "long")}` : undefined} />
          <NumberField
            id="return"
            label="Yearly return"
            suffix="%"
            step="0.5"
            value={annualReturnPercent}
            onChange={setAnnualReturnPercent}
            error={returnMessage.error}
            warning={returnMessage.warning}
          />
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setGoalName(defaults.goalName);
              setGoalAmount(defaults.goalAmount);
              setAlreadySaved(defaults.alreadySaved);
              setYears(defaults.years);
              setAnnualReturnPercent(defaults.annualReturnPercent);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="savings-goal" />
        ) : (
          <>
            <HeroResult
              label="Save each month"
              value={result.alreadyThere && result.noMoreDepositsRequired ? "You’re there" : result.noMoreDepositsRequired ? "Nothing more" : formatMoney(result.monthlyRequired)}
              unit={result.noMoreDepositsRequired ? undefined : "/ month"}
              note={`${goalName ? `For: ${goalName}. ` : ""}${result.alreadyThere && !result.noMoreDepositsRequired ? "You have enough today, but it would shrink at this return." : result.alreadyThere ? "You already have enough." : result.noMoreDepositsRequired ? "What you’ve saved should grow enough on its own." : ""}`}
              tone="positive"
              stats={[
                ...(!result.noMoreDepositsRequired ? [{ label: "Total you’ll add", value: formatMoney(result.monthlyRequired * Math.round(years * 12)) }] : []),
                { label: "Interest and growth", value: formatMoney(result.interestEarned), tone: result.interestEarned < 0 ? "negative" : "positive" },
                { label: "Done by", value: formatMonthYear(targetDate) },
              ]}
            />
            <ProgressBar
              percent={result.progressPercent}
              leftLabel={`${formatMoney(alreadySaved)} saved so far`}
              rightLabel={`Goal ${formatMoney(goalAmount)}`}
            />
            <InteractiveChart model={chartModel!} />
          </>
        )
      }
      analysis={
        result ? (
          <>
            <ResultDetailSection
              title="Year by year"
            >
              <ResultDataTable
                caption="Year by year"
                columns={[
                  { key: "period", label: "When" },
                  { key: "deposits", label: "You added" },
                  { key: "growth", label: "Growth", tone: "growth" },
                  { key: "balance", label: "Total" },
                  { key: "progress", label: "Of your goal" },
                ]}
                previewCount={5}
                expandLabel="Show every year"
                rows={result.series.filter((point, index) => index === 0 || index === result.series.length - 1 || Math.round(point.year * 12) % 12 === 0).map((point) => {
                  const months = Math.round(point.year * 12);
                  const deposited = result.monthlyRequired * months;
                  const growth = point.value - alreadySaved - deposited;
                  const progress = point.goal > 0 ? (point.value / point.goal) * 100 : 0;
                  return {
                    key: `Month ${months}`,
                    cells: {
                      period: months === 0 ? "Today" : months % 12 === 0 ? `Year ${months / 12}` : `Month ${months}`,
                      deposits: moneyCell(deposited, false),
                      growth: moneyCell(growth, false),
                      balance: moneyCell(point.value, false),
                      progress: `${progress.toFixed(0)}%`,
                    },
                  };
                })}
              />
            </ResultDetailSection>
            {Number.isFinite(whatIfMonths) && whatIfPayment > result.monthlyRequired ? (
              <div className="rounded-xl border border-border bg-surface px-4 py-3 text-sm">
                <p className="text-muted">
                  Save {formatMoney(whatIfPayment)} a month instead and you’ll get there {formatDurationLong(Math.max(0, years * 12 - whatIfMonths))} sooner.
                </p>
              </div>
            ) : null}
          </>
        ) : null
      }
    />
  );
}
