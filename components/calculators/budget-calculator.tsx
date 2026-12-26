"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { budgetChart } from "@/lib/chart-data/adapters";

import { Plus, X } from "lucide-react";
import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo } from "react";
import { DeviceSaveButton } from "@/components/calculator/device-save";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { ProgressBar } from "@/components/calculator/progress-bar";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField, NumberInput } from "@/components/inputs/fields";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { calculateBudget, defaultBudgetCategories, type BudgetCategory } from "@/lib/calculators/budget";
import { calculators } from "@/lib/calculators/catalog";
import { formatMoney, formatPercent } from "@/lib/format";
import { useDeviceRecord } from "@/lib/use-device-record";


type SavedBudget = { monthlyIncome: number; categories: BudgetCategory[] };

const budgetFallback: SavedBudget = { monthlyIncome: 5000, categories: defaultBudgetCategories };

export function BudgetCalculator() {
  const { calculate } = useCalculatorFlow();
  const { value, update, save, clear, saved, dirty } = useDeviceRecord("budget", budgetFallback);
  const { monthlyIncome, categories } = value;
  const { result, error } = useMemo(() => evaluateCalculation(() => calculateBudget({ monthlyIncome, categories })), [monthlyIncome, categories]);

  useSharedInputs({ monthlyIncome, categories }, (shared) => { update(shared); });

  const chartModel = useMemo(() => result ? budgetChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<div className="flex flex-wrap items-center gap-2"><DeviceSaveButton saved={saved} dirty={dirty} onSave={save} onClear={clear} /><ShareBar slug="budget" payload={{ monthlyIncome, categories }} /></div>}
      title="Monthly Budget Planner"
      description={calculators.budget.subtitle}
      formTitle="Your month"
      inputs={
        <div className="space-y-4">
          <NumberField id="income" label="Monthly take-home pay" prefix="$" value={monthlyIncome} onChange={(next) => update({ ...value, monthlyIncome: next })} />
          <p className="text-sm font-medium">Monthly expenses</p>
          <div className="space-y-2">
            {categories.map((category, index) => (
              <div key={index} className="row-editor">
                <input
                  value={category.name}
                  onChange={(event) => {
                    const next = [...categories];
                    next[index] = { ...category, name: event.target.value };
                    update({ ...value, categories: next });
                  }}
                  className="h-12 rounded-xl border border-border bg-card px-3 text-base"
                  aria-label="Expense name"
                  placeholder="Name"
                />
                <NumberInput
                  value={category.amount}
                  invalid={!Number.isFinite(category.amount)}
                  onChange={(amount) => {
                    const next = [...categories];
                    next[index] = { ...category, amount };
                    update({ ...value, categories: next });
                  }}
                  className="field-control h-12 rounded-xl border border-border bg-card px-3 text-base tabular-nums"
                  aria-label={`${category.name || "Expense"} amount`}
                />
                <button
                  type="button"
                  className="inline-flex h-12 w-11 items-center justify-center rounded-xl border border-border"
                  onClick={() => update({ ...value, categories: categories.filter((_, itemIndex) => itemIndex !== index) })}
                  aria-label={`Remove ${category.name || "expense"}`}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => update({ ...value, categories: [...categories, { name: "", amount: 0 }] })}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-border text-sm font-semibold"
          >
            <Plus className="h-4 w-4" />
            Add expense
          </button>
          <CalculatorActions
            confirmReset
            onCalculate={calculate}
            onReset={() => {
              update(budgetFallback);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="budget" />
        ) : (
          <>
            <HeroResult
              label={result.surplus >= 0 ? "Left over each month" : "Short each month"}
              value={formatMoney(Math.abs(result.surplus))}
              unit="/ month"
              note={result.surplus >= 0 ? undefined : "Your expenses are more than your income."}
              tone={result.surplus >= 0 ? "positive" : "negative"}
              stats={[
                { label: "Income", value: formatMoney(monthlyIncome) },
                { label: "Expenses", value: formatMoney(result.expenses), tone: "negative" },
              ]}
            />
            <ProgressBar
              percent={result.spentPercent ?? 0}
              leftLabel={`${formatPercent(result.spentPercent, 0)} spent`}
              rightLabel={`${formatPercent(result.remainingIncomeRate, 0)} left`}
            />
            <InteractiveChart model={chartModel!} />
          </>
        )
      }
      analysis={
        result ? (
          <>
            <ResultDetailSection
              title="Your expenses"
            >
              <ResultDataTable
                caption="Your expenses"
                columns={[
                  { key: "category", label: "Expense" },
                  { key: "amount", label: "Amount" },
                  { key: "spending", label: "Share of spending" },
                  { key: "income", label: "Share of income" },
                ]}
                previewCount={5}
                expandLabel="Show all expenses"
                collapseLabel="Show fewer"
                rows={result.chartItems.map((item) => ({
                  key: item.name,
                  cells: {
                    category: item.name || "Unnamed",
                    amount: moneyCell(item.amount, false),
                    spending: result.expenses > 0 ? formatPercent((item.amount / result.expenses) * 100, 0) : "—",
                    income: monthlyIncome > 0 ? formatPercent((item.amount / monthlyIncome) * 100, 0) : "—",
                  },
                }))}
              />
            </ResultDetailSection>
          </>
        ) : null
      }
    />
  );
}
