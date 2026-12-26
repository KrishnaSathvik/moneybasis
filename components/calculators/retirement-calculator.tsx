"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { retirementChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo, useState } from "react";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField } from "@/components/inputs/fields";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import { calculateRetirement, type RetirementResult } from "@/lib/calculators/retirement";
import { formatMoney } from "@/lib/format";
import { percentFieldMessage } from "@/lib/validation";

const defaults = {
  currentAge: 30,
  retirementAge: 65,
  currentSavings: 25000,
  monthlyContribution: 800,
  annualReturnPercent: 7,
  monthlyNeed: 4000,
  monthlyOtherIncome: 0,
  inflationPercent: 2.5,
  contributionIncreasePercent: 0,
  withdrawalRatePercent: 4,
  lifeExpectancy: 90,
};

export function RetirementCalculator() {
  const { calculate } = useCalculatorFlow();
  const [currentAge, setCurrentAge] = useState(defaults.currentAge);
  const [retirementAge, setRetirementAge] = useState(defaults.retirementAge);
  const [currentSavings, setCurrentSavings] = useState(defaults.currentSavings);
  const [monthlyContribution, setMonthlyContribution] = useState(
    defaults.monthlyContribution,
  );
  const [annualReturnPercent, setAnnualReturnPercent] = useState(
    defaults.annualReturnPercent,
  );
  const [monthlyNeed, setMonthlyNeed] = useState(defaults.monthlyNeed);
  const [monthlyOtherIncome, setMonthlyOtherIncome] = useState(defaults.monthlyOtherIncome);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [inflationPercent, setInflationPercent] = useState(
    defaults.inflationPercent,
  );
  const [contributionIncreasePercent, setContributionIncreasePercent] =
    useState(defaults.contributionIncreasePercent);
  const [withdrawalRatePercent, setWithdrawalRatePercent] = useState(
    defaults.withdrawalRatePercent,
  );
  const [lifeExpectancy, setLifeExpectancy] = useState(defaults.lifeExpectancy);
  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() => calculateRetirement({
        currentAge,
        retirementAge,
        currentSavings,
        monthlyContribution,
        annualReturnPercent,
        monthlyNeed,
        monthlyOtherIncome,
        inflationPercent,
        contributionIncreasePercent,
        withdrawalRatePercent,
        lifeExpectancy,
      })),
    [
      currentAge,
      retirementAge,
      currentSavings,
      monthlyContribution,
      annualReturnPercent,
      monthlyNeed,
      monthlyOtherIncome,
      inflationPercent,
      contributionIncreasePercent,
      withdrawalRatePercent,
      lifeExpectancy,
    ],
  );
  const returnMessage = percentFieldMessage(
    annualReturnPercent,
    15,
    "This",
  );

  useSharedInputs({
                currentAge,
                retirementAge,
                currentSavings,
                monthlyContribution,
                annualReturnPercent,
                monthlyNeed,
                monthlyOtherIncome,
                inflationPercent,
                contributionIncreasePercent,
                withdrawalRatePercent,
                lifeExpectancy,
              }, (shared) => { setCurrentAge(shared.currentAge); setRetirementAge(shared.retirementAge); setCurrentSavings(shared.currentSavings); setMonthlyContribution(shared.monthlyContribution); setAnnualReturnPercent(shared.annualReturnPercent); setMonthlyNeed(shared.monthlyNeed); setMonthlyOtherIncome(shared.monthlyOtherIncome ?? 0); setInflationPercent(shared.inflationPercent); setContributionIncreasePercent(shared.contributionIncreasePercent); setWithdrawalRatePercent(shared.withdrawalRatePercent); setLifeExpectancy(shared.lifeExpectancy); });

  const chartModel = useMemo(() => result ? retirementChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar
              slug="retirement"
              payload={{
                currentAge,
                retirementAge,
                currentSavings,
                monthlyContribution,
                annualReturnPercent,
                monthlyNeed,
                monthlyOtherIncome,
                inflationPercent,
                contributionIncreasePercent,
                withdrawalRatePercent,
                lifeExpectancy,
              }}
            />}
      title="Retirement Calculator"
      description={calculators.retirement.subtitle}
      formTitle="Your details"
      inputs={
        <div className="space-y-4">
          <NumberField
            id="age"
            label="Your age"
            value={currentAge}
            onChange={setCurrentAge}
          />
          <NumberField
            id="retire"
            label="Retirement age"
            value={retirementAge}
            onChange={setRetirementAge}
          />
          <NumberField
            id="savings"
            label="Retirement savings so far"
            prefix="$"
            value={currentSavings}
            onChange={setCurrentSavings}
          />
          <NumberField
            id="contribution"
            label="Monthly deposit"
            prefix="$"
            value={monthlyContribution}
            onChange={setMonthlyContribution}
          />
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
          <NumberField
            id="need"
            label="Monthly spending in retirement"
            prefix="$"
            value={monthlyNeed}
            onChange={setMonthlyNeed}
            hint="At today’s prices. We add inflation for you."
          />
          <NumberField
            id="other-income"
            label="Monthly Social Security and other income"
            prefix="$"
            value={monthlyOtherIncome}
            onChange={setMonthlyOtherIncome}
            hint="Your own estimate is at ssa.gov."
          />
          <button
            type="button"
            className="text-sm font-medium text-primary"
            onClick={() => setShowAdvanced((value) => !value)}
          >
            {showAdvanced ? "Hide more options" : "More options"}
          </button>
          {showAdvanced ? (
            <>
              <NumberField
                id="inflation"
                label="Yearly inflation"
                suffix="%"
                step="0.5"
                value={inflationPercent}
                onChange={setInflationPercent}
                {...percentFieldMessage(inflationPercent, 15, "Inflation")}
              />
              <NumberField
                id="increase"
                label="Raise my deposit each year by"
                suffix="%"
                step="0.5"
                value={contributionIncreasePercent}
                onChange={setContributionIncreasePercent}
              />
              <NumberField
                id="withdraw"
                label="Share of savings to take out in the first year"
                suffix="%"
                step="0.1"
                value={withdrawalRatePercent}
                onChange={setWithdrawalRatePercent}
              />
              <NumberField
                id="life"
                label="Plan until age"
                value={lifeExpectancy}
                onChange={setLifeExpectancy}
              />
            </>
          ) : null}
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setCurrentAge(defaults.currentAge);
              setRetirementAge(defaults.retirementAge);
              setCurrentSavings(defaults.currentSavings);
              setMonthlyContribution(defaults.monthlyContribution);
              setAnnualReturnPercent(defaults.annualReturnPercent);
              setMonthlyNeed(defaults.monthlyNeed);
              setMonthlyOtherIncome(defaults.monthlyOtherIncome);
              setInflationPercent(defaults.inflationPercent);
              setContributionIncreasePercent(
                defaults.contributionIncreasePercent,
              );
              setWithdrawalRatePercent(defaults.withdrawalRatePercent);
              setLifeExpectancy(defaults.lifeExpectancy);
              setShowAdvanced(false);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="retirement"
          />
        ) : (
          <>
            <HeroResult
              label={`What you could have at ${retirementAge}`}
              value={formatMoney(result.nestEgg)}
              note={
                result.drawdownStatus === "depleted"
                  ? `With this much spending, it would run out around age ${Math.floor(retirementAge + result.monthsFundsLast / 12)}.`
                  : `With this much spending, it would last past age ${lifeExpectancy}.`
              }
              stats={[
                {
                  label: "You put in",
                  value: formatMoney(result.totalContributions),
                },
                {
                  label: "Growth",
                  value: formatMoney(result.investmentGrowth),
                  tone: "positive",
                },
                {
                  label: "Years until retirement",
                  value: String(result.yearsToSave),
                },
                ...(inflationPercent > 0
                  ? [{
                      label: "At today’s prices",
                      value: formatMoney(result.nestEgg / Math.pow(1 + inflationPercent / 100, result.yearsToSave)),
                    }]
                  : []),
              ]}
            />
            <div className="grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-5">
              <div>
                <p className="text-sm text-muted">Your savings could give you</p>
                <p className="mt-2 text-xl font-semibold">{formatMoney(result.safeMonthlyWithdrawal)} a month</p>
                <p className="mt-1 text-xs text-muted">Taking out {withdrawalRatePercent}% in the first year</p>
              </div>
              <div>
                <p className="text-sm text-muted">You’d need from savings</p>
                <p className="mt-2 text-xl font-semibold">{formatMoney(result.monthlyNeedAtRetirement)} a month</p>
                {inflationPercent > 0 ? (
                  <p className="mt-1 text-xs text-muted">{formatMoney(Math.max(0, monthlyNeed - monthlyOtherIncome))} at today’s prices</p>
                ) : null}
              </div>
            </div>
            <InteractiveChart model={chartModel!} />
          </>
        )
      }
      analysis={
        result ? (
          <>
            <ResultDetailSection
              title="Your savings by age"
            >
              <RetirementProjectionTable series={result.series} currentAge={currentAge} retirementAge={retirementAge} />
            </ResultDetailSection>
          </>
        ) : null
      }
    />
  );
}

function retirementPreview(series: RetirementResult["series"], currentAge: number, retirementAge: number) {
  const targets = [currentAge, 40, 50, 60, retirementAge];
  const picked: RetirementResult["series"] = [];
  for (const age of targets) {
    const row = series.find((point) => point.phase === "accumulation" && Math.abs(point.age - age) < 0.05);
    if (row && !picked.some((item) => item.age === row.age && item.phase === row.phase)) picked.push(row);
  }
  const last = series.at(-1);
  if (last && !picked.some((item) => item.age === last.age && item.phase === last.phase)) picked.push(last);
  return picked;
}

function RetirementProjectionTable({
  series,
  currentAge,
  retirementAge,
}: {
  series: RetirementResult["series"];
  currentAge: number;
  retirementAge: number;
}) {
  const [open, setOpen] = useState(false);
  const rows = open ? series : retirementPreview(series, currentAge, retirementAge);
  return (
    <div>
      <ResultDataTable
        caption="Your savings by age"
        columns={[
          { key: "age", label: "Age" },
          { key: "value", label: "Savings" },
        ]}
        rows={rows.map((row) => ({
          key: `${row.phase}-${row.age}`,
          cells: {
            age: row.age % 1 === 0 ? row.age : `About ${Math.floor(row.age)}`,
            value: moneyCell(row.value, false),
          },
        }))}
      />
      {series.length > retirementPreview(series, currentAge, retirementAge).length ? (
        <button type="button" className="expand-action" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
          {open ? "Show fewer ages" : "Show every age"}
        </button>
      ) : null}
    </div>
  );
}
