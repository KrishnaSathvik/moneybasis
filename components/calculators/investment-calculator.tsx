"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { investmentChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo, useState } from "react";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { ResultDataTable, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField, SelectField } from "@/components/inputs/fields";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { calculators } from "@/lib/calculators/catalog";
import {
  calculateInvestment,
  type CompoundingFrequency,
} from "@/lib/calculators/investment";
import { formatMoney } from "@/lib/format";
import { percentFieldMessage, rateFieldMessage } from "@/lib/validation";

const defaults = {
  startingAmount: 10000,
  monthlyContribution: 500,
  annualReturnPercent: 7,
  years: 20,
  compoundingFrequency: "monthly" as CompoundingFrequency,
  contributionIncreasePercent: 0,
  inflationPercent: 0,
};

export function InvestmentCalculator() {
  const { calculate } = useCalculatorFlow();
  const [startingAmount, setStartingAmount] = useState(defaults.startingAmount);
  const [monthlyContribution, setMonthlyContribution] = useState(defaults.monthlyContribution);
  const [annualReturnPercent, setAnnualReturnPercent] = useState(defaults.annualReturnPercent);
  const [years, setYears] = useState(defaults.years);
  const [compoundingFrequency, setCompoundingFrequency] = useState<CompoundingFrequency>(defaults.compoundingFrequency);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [contributionIncreasePercent, setContributionIncreasePercent] = useState(defaults.contributionIncreasePercent);
  const [inflationPercent, setInflationPercent] = useState(defaults.inflationPercent);
  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() => calculateInvestment({
        startingAmount,
        monthlyContribution,
        annualReturnPercent,
        years,
        compoundingFrequency,
        contributionIncreasePercent,
        inflationPercent,
      })),
    [startingAmount, monthlyContribution, annualReturnPercent, years, compoundingFrequency, contributionIncreasePercent, inflationPercent],
  );
  const returnMessage = rateFieldMessage(annualReturnPercent, 15);

  useSharedInputs({ startingAmount, monthlyContribution, annualReturnPercent, years, compoundingFrequency, contributionIncreasePercent, inflationPercent }, (shared) => { setStartingAmount(shared.startingAmount); setMonthlyContribution(shared.monthlyContribution); setAnnualReturnPercent(shared.annualReturnPercent); setYears(shared.years); setCompoundingFrequency(shared.compoundingFrequency); setContributionIncreasePercent(shared.contributionIncreasePercent); setInflationPercent(shared.inflationPercent); if (shared.contributionIncreasePercent || shared.inflationPercent) setShowAdvanced(true); });

  const chartModel = useMemo(() => result ? investmentChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar
              slug="compound-interest"
              payload={{ startingAmount, monthlyContribution, annualReturnPercent, years, compoundingFrequency, contributionIncreasePercent, inflationPercent }}
            />}
      title="Compound Interest Calculator"
      description={calculators["compound-interest"].subtitle}
      formTitle="Your savings"
      inputs={
        <div className="space-y-4">
          <NumberField id="starting" label="Starting amount" prefix="$" value={startingAmount} onChange={setStartingAmount} />
          <NumberField id="monthly" label="Monthly deposit" prefix="$" value={monthlyContribution} onChange={setMonthlyContribution} />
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
          <NumberField id="years" label="Years" value={years} onChange={setYears} />
          <SelectField
            id="compounding"
            label="How often it compounds"
            value={compoundingFrequency}
            onChange={(value) => setCompoundingFrequency(value as CompoundingFrequency)}
            options={[
              { value: "annually", label: "Once a year" },
              { value: "semiannually", label: "Twice a year" },
              { value: "quarterly", label: "Every 3 months" },
              { value: "monthly", label: "Monthly" },
              { value: "daily", label: "Daily" },
            ]}
          />
          <button type="button" className="text-sm font-medium text-primary" onClick={() => setShowAdvanced((value) => !value)}>
            {showAdvanced ? "Hide more options" : "More options"}
          </button>
          {showAdvanced ? (
            <>
              <NumberField
                id="increase"
                label="Raise my deposit each year by"
                suffix="%"
                step="0.5"
                value={contributionIncreasePercent}
                onChange={setContributionIncreasePercent}
                {...percentFieldMessage(contributionIncreasePercent, 20, "This")}
              />
              <NumberField
                id="inflation"
                label="Yearly inflation"
                suffix="%"
                step="0.5"
                value={inflationPercent}
                onChange={setInflationPercent}
                {...percentFieldMessage(inflationPercent, 15, "Inflation")}
              />
            </>
          ) : null}
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setStartingAmount(defaults.startingAmount);
              setMonthlyContribution(defaults.monthlyContribution);
              setAnnualReturnPercent(defaults.annualReturnPercent);
              setYears(defaults.years);
              setCompoundingFrequency(defaults.compoundingFrequency);
              setContributionIncreasePercent(defaults.contributionIncreasePercent);
              setInflationPercent(defaults.inflationPercent);
              setShowAdvanced(false);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="compound-interest" />
        ) : (
          <>
            <HeroResult
              label={`What you could have in ${years} ${years === 1 ? "year" : "years"}`}
              value={formatMoney(result.finalValue)}
              note={inflationPercent !== 0 ? `That would buy about what ${formatMoney(result.realFutureValue)} buys today.` : undefined}
              stats={[
                { label: "Starting amount", value: formatMoney(startingAmount) },
                { label: "Your deposits", value: formatMoney(result.totalContributed - startingAmount) },
                { label: "Growth", value: formatMoney(result.interestEarned), tone: result.interestEarned < 0 ? "negative" : "positive" },
              ]}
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
                  { key: "year", label: "Year" },
                  { key: "contributed", label: "You put in" },
                  { key: "growth", label: "Growth", tone: result.series.some((row) => row.growth < 0) ? undefined : "growth" },
                  { key: "balance", label: "Balance" },
                ]}
                previewCount={5}
                expandLabel="Show every year"
                collapseLabel="Show fewer years"
                rows={result.series.map((row) => ({
                  key: `Year ${row.year}`,
                  cells: {
                    year: row.year === 0 ? "Now" : `Year ${row.year}`,
                    contributed: moneyCell(row.contributed),
                    growth: moneyCell(row.growth),
                    balance: moneyCell(row.portfolio),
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
