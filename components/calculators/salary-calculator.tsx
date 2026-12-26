"use client";

import { InteractiveChart } from "@/components/charts/interactive-chart";
import { salaryChart } from "@/lib/chart-data/adapters";

import { evaluateCalculation } from "@/lib/calculation-result";
import { useMemo, useState } from "react";
import { CalculatorActions, CalculatorFrame } from "@/components/calculator/frame";
import { BreakdownList, ResultDetailSection, moneyCell } from "@/components/calculator/result-detail";
import { useSharedInputs } from "@/lib/use-shared-inputs";
import { ShareBar } from "@/components/calculator/share-bar";
import { useCalculatorFlow } from "@/components/calculator/use-flow";
import { NumberField, SelectField } from "@/components/inputs/fields";
import { SegmentedControl } from "@/components/inputs/segmented";
import { EmptyResults, HeroResult } from "@/components/results/stats";
import { CURRENT_TAX_YEAR, getTaxYearData, supportedTaxYears, type FilingStatus } from "@/data/tax";
import { calculateSalary } from "@/lib/calculators/salary";
import { calculators } from "@/lib/calculators/catalog";
import { formatMoney } from "@/lib/format";

const defaults = {
  annualSalary: 75000,
  // Exactly $75,000 over 2,080 hours, so switching modes keeps the same pay.
  hourlyRate: 75000 / 2080,
  hoursPerWeek: 40,
  weeksPerYear: 52,
  filingStatus: "single" as FilingStatus,
  mode: "salary" as "salary" | "hourly",
  taxYear: CURRENT_TAX_YEAR,
  traditional401k: 0,
  healthInsurance: 0,
  otherPretax: 0,
};


export function SalaryCalculator() {
  const { calculate } = useCalculatorFlow();
  const [mode, setMode] = useState<"salary" | "hourly">(defaults.mode);
  const [annualSalary, setAnnualSalary] = useState(defaults.annualSalary);
  const [hourlyRate, setHourlyRate] = useState(defaults.hourlyRate);
  const [hoursPerWeek, setHoursPerWeek] = useState(defaults.hoursPerWeek);
  const [weeksPerYear, setWeeksPerYear] = useState(defaults.weeksPerYear);
  const [filingStatus, setFilingStatus] = useState<FilingStatus>(defaults.filingStatus);
  const [taxYear, setTaxYear] = useState(defaults.taxYear);
  const [showOptional, setShowOptional] = useState(false);
  const [traditional401k, setTraditional401k] = useState(defaults.traditional401k);
  const [healthInsurance, setHealthInsurance] = useState(defaults.healthInsurance);
  const [otherPretax, setOtherPretax] = useState(defaults.otherPretax);

  const { result, error } = useMemo(
    () =>
      evaluateCalculation(() => calculateSalary({
        mode,
        annualSalary,
        hourlyRate,
        hoursPerWeek,
        weeksPerYear,
        filingStatus,
        taxYear,
        traditional401k,
        healthInsurance,
        otherPretax,
      })),
    [mode, annualSalary, hourlyRate, hoursPerWeek, weeksPerYear, filingStatus, taxYear, traditional401k, healthInsurance, otherPretax],
  );
  const tax = getTaxYearData(taxYear);

  useSharedInputs({ mode, annualSalary, hourlyRate, hoursPerWeek, weeksPerYear, filingStatus, taxYear, traditional401k, healthInsurance, otherPretax }, (shared) => { setMode(shared.mode); setAnnualSalary(shared.annualSalary); setHourlyRate(shared.hourlyRate); setHoursPerWeek(shared.hoursPerWeek); setWeeksPerYear(shared.weeksPerYear); setFilingStatus(shared.filingStatus); setTaxYear(shared.taxYear); setTraditional401k(shared.traditional401k); setHealthInsurance(shared.healthInsurance); setOtherPretax(shared.otherPretax); if (shared.traditional401k || shared.healthInsurance || shared.otherPretax) setShowOptional(true); });

  const chartModel = useMemo(() => result ? salaryChart(result) : null, [result]);

  return (
    <CalculatorFrame
      validationError={error}
      share={<ShareBar
              slug="salary-hourly"
              payload={{ mode, annualSalary, hourlyRate, hoursPerWeek, weeksPerYear, filingStatus, taxYear, traditional401k, healthInsurance, otherPretax }}
            />}
      title="Salary ↔ Hourly Calculator"
      description={calculators["salary-hourly"].subtitle}
      formTitle="Your pay"
      inputs={
        <div className="space-y-4">
          <SegmentedControl
            label="Convert"
            value={mode}
            onChange={(next) => {
              if (next === mode) return;
              const hours = hoursPerWeek * weeksPerYear;
              // Carry the exact pay across, rounding only for display.
              if (next === "hourly" && Number.isFinite(annualSalary) && hours > 0) setHourlyRate(annualSalary / hours);
              if (next === "salary" && Number.isFinite(hourlyRate) && hours > 0) setAnnualSalary(Math.round(hourlyRate * hours * 100) / 100);
              setMode(next);
            }}
            options={[
              { value: "salary", label: "Salary → Hourly" },
              { value: "hourly", label: "Hourly → Salary" },
            ]}
          />
          {mode === "salary" ? (
            <NumberField id="salary" label="Yearly salary" prefix="$" value={annualSalary} onChange={setAnnualSalary} />
          ) : (
            <NumberField id="hourly" label="Hourly pay" prefix="$" step="0.01" value={hourlyRate} onChange={setHourlyRate} />
          )}
          <NumberField id="hours" label="Hours a week" value={hoursPerWeek} onChange={setHoursPerWeek} />
          <NumberField id="weeks" label="Paid weeks a year" value={weeksPerYear} onChange={setWeeksPerYear} />
          <SelectField
            id="filing"
            label="Filing status"
            value={filingStatus}
            onChange={(value) => setFilingStatus(value as FilingStatus)}
            options={[
              { value: "single", label: "Single" },
              { value: "mfj", label: "Married filing jointly" },
              { value: "hoh", label: "Head of household" },
            ]}
          />
          <SelectField
            id="year"
            label="Tax year"
            value={String(taxYear)}
            onChange={(value) => setTaxYear(Number(value))}
            options={supportedTaxYears.map((year) => ({ value: String(year), label: String(year) }))}
          />
          <button type="button" className="text-sm font-medium text-primary" onClick={() => setShowOptional((value) => !value)}>
            {showOptional ? "Hide 401(k) and health insurance" : "Add 401(k) or health insurance"}
          </button>
          {showOptional ? (
            <>
              <NumberField id="k401" label="401(k) a year" prefix="$" value={traditional401k} onChange={setTraditional401k} hint={`The most you can put in for ${taxYear} is ${formatMoney(tax.retirement401kLimit)}, or more if you’re 50 or older.`} />
              <NumberField id="health" label="Health insurance a year" prefix="$" value={healthInsurance} onChange={setHealthInsurance} hint="What comes out of your pay before tax." />
              <NumberField id="other" label="Other pre-tax deductions a year" prefix="$" value={otherPretax} onChange={setOtherPretax} />
            </>
          ) : null}
          <CalculatorActions
            onCalculate={calculate}
            onReset={() => {
              setMode(defaults.mode);
              setAnnualSalary(defaults.annualSalary);
              setHourlyRate(defaults.hourlyRate);
              setHoursPerWeek(defaults.hoursPerWeek);
              setWeeksPerYear(defaults.weeksPerYear);
              setFilingStatus(defaults.filingStatus);
              setTaxYear(defaults.taxYear);
              setTraditional401k(defaults.traditional401k);
              setHealthInsurance(defaults.healthInsurance);
              setOtherPretax(defaults.otherPretax);
              setShowOptional(false);
            }}
          />
        </div>
      }
      results={
        !result ? (
          <EmptyResults slug="salary-hourly" />
        ) : (
          <>
            <HeroResult
              label={`Your take-home pay in ${taxYear}`}
              value={formatMoney(result.netAnnual / 12)}
              unit="/ month"
              note="After federal income tax, Social Security and Medicare. State tax is not included."
              stats={[
                mode === "salary"
                  ? { label: "Hourly pay before tax", value: `$${result.hourlyRate.toFixed(2)}` }
                  : { label: "Yearly pay before tax", value: formatMoney(result.annualSalary) },
                { label: "Federal income tax", value: formatMoney(result.federalTax) },
                { label: "Social Security + Medicare", value: formatMoney(result.fica) },
              ]}
            />
            <div className="period-table">
              <p className="mb-2 text-sm font-medium">Take-home pay</p>
              <dl className="period-metrics">
                {result.periods.map((period) => (
                  <div key={period.period}>
                    <dt>{period.period}</dt>
                    <dd>{period.isHourly ? `$${period.net.toFixed(2)}` : formatMoney(period.net)}</dd>
                    <dd className="period-gross">{period.isHourly ? `$${period.gross.toFixed(2)}` : formatMoney(period.gross)} before tax</dd>
                  </div>
                ))}
              </dl>
            </div>
            <InteractiveChart model={chartModel!} />
          </>
        )
      }
      analysis={
        result ? (
          <>
            <ResultDetailSection
              title="Where your yearly pay goes"
            >
              <BreakdownList
                rows={[
                  { label: "Pay before tax", value: moneyCell(result.annualSalary, false) },
                  ...(result.pretax > 0 ? [{ label: "401(k), health insurance and similar", value: moneyCell(result.pretax, false) }] : []),
                  { label: "Federal income tax", value: moneyCell(result.federalTax, false) },
                  { label: "Social Security", value: moneyCell(result.socialSecurity, false) },
                  { label: "Medicare", value: moneyCell(result.medicare - result.additionalMedicare, false) },
                  ...(result.additionalMedicare > 0 ? [{ label: "Extra Medicare for high pay", value: moneyCell(result.additionalMedicare, false) }] : []),
                  { label: "Take-home pay", value: moneyCell(result.netAnnual, false) },
                ]}
              />
            </ResultDetailSection>
          </>
        ) : null
      }
    />
  );
}
