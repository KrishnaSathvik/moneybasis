"""Independent editorial oracle. Python Decimal only; never imports production code.
Run from repository root. Regenerates committed examples, exhibits and engine expectations.
"""
from decimal import Decimal as D, getcontext
from pathlib import Path
import json
getcontext().prec = 50
values, cases, exhibits = {}, [], {}
def val(key, value):
    values[key] = float(value)
    return value
def case(id, function, inputs, expected, basis, sources):
    cases.append(dict(id=id, function=function, args=inputs, expected=expected, tolerance=.01, basis=basis, sources=sources, relationship='Independent arithmetic compared with frozen MoneyBasis v1 engine; sources support definitions, not these hypothetical amounts.'))
def exhibit(id, title, columns, rows, formats, case_ids, kind='table', series=None):
    """case_ids name the checked cases these numbers come from."""
    exhibits[id] = dict(title=title, columns=columns, rows=rows, formats=formats, kind=kind, series=series or [], caseIds=case_ids)
def number(x): return float(x)
# Freddie Mac weekly survey averages, December 24, 2026. RATE30 matches lib/rates.ts.
RATE30,RATE15=7.21,6.59
def pv_payment(principal, percent, months):
    r = D(str(percent))/1200
    return D(principal)/sum((1+r)**(-m) for m in range(1, months+1))
def fv(principal, deposit, percent, months):
    r = D(str(percent))/1200
    return D(principal)*(1+r)**months+D(deposit)*sum((1+r)**k for k in range(months))
# Mortgage: discounted present value determines payment; monthly ledger is a separate check.
pay=pv_payment(320000,RATE30,360); bal=D(320000); months=[]; annual=[]
for n in range(1,361):
    interest=bal*D(str(RATE30))/1200; paid=min(pay,bal+interest); principal=paid-interest; bal-=principal
    if abs(bal)<D('1e-35'): bal=D(0)
    months.append([n,paid,principal,interest,bal])
    if n%12==0:
        annual.append([n//12,sum(x[2] for x in months[-12:]),sum(x[3] for x in months[-12:]),bal])
val('mortgage.payment',pay);val('mortgage.firstInterest',months[0][3]);val('mortgage.firstPrincipal',months[0][2]);val('mortgage.totalInterest',sum(x[3] for x in months));val('mortgage.totalCost',pay+750)
case('mortgage','calculateMortgage',[dict(homePrice=400000,downPayment=80000,annualRatePercent=RATE30,termYears=30)],dict(monthlyPayment=pay,totalInterest=values['mortgage.totalInterest'],**{'months.0.interest':months[0][3],'months.0.principal':months[0][2],'months.last.balance':0}), 'Payment = principal / sum of discounted monthly unit payments; interest uses opening balance × note rate / 12.', ['mortgage','apr'])
# Investment series use direct geometric sums, not a mutable monthly production loop.
rows=[]
for year in range(0,21,5):
    total=fv(10000,500,7,year*12); contributed=D(10000+500*12*year)
    rows.append([year,contributed,total-contributed,total])
compound_rows=rows;end=rows[-1][-1]; real=end/D('1.03')**20
for k,x in [('lump',D(10000)*D('1.05')**10),('total',end),('contributed',130000),('growth',end-130000),('real',real),('loss',D(1000)*D('.99')**12)]:val('compound.'+k,x)
case('compound-monthly','calculateInvestment',[dict(startingAmount=10000,monthlyContribution=500,annualReturnPercent=7,years=20,compoundingFrequency='monthly',inflationPercent=3)],dict(finalValue=end,totalContributed=130000,interestEarned=end-130000,realFutureValue=real),'End-month geometric sum at 7% nominal / 12; divide final value by 1.03^20 for today-dollar value.',['compound','apy','inflation'])
case('compound-lump','calculateInvestment',[dict(startingAmount=10000,monthlyContribution=0,annualReturnPercent=5,years=10,compoundingFrequency='annually')],dict(finalValue=values['compound.lump']),'10000 × 1.05^10; annual compounding.',['compound'])
case('compound-zero','calculateInvestment',[dict(startingAmount=1000,monthlyContribution=100,annualReturnPercent=0,years=1)],dict(finalValue=2200,interestEarned=0),'Zero return: initial $1,000 plus twelve $100 month-end deposits.',['compound'])
case('compound-loss','calculateInvestment',[dict(startingAmount=1000,monthlyContribution=0,annualReturnPercent=-12,years=1)],dict(finalValue=values['compound.loss'],interestEarned=values['compound.loss']-1000),'1000 × 0.99^12; signed loss.',['compound'])
# 2027 brackets transcribed separately from IRS Rev. Proc. 2026-35, SSA and IRS Medicare.
B1,B2=D(12800),D(52025)
base=dict(mode='salary',annualSalary=75000,hoursPerWeek=40,weeksPerYear=52,filingStatus='single',taxYear=2027,traditional401k=0,healthInsurance=0)
def salary(k,h):
    taxable=D(75000-k-h-16600)
    tax=min(taxable,B1)*D('.10')+max(D(0),min(taxable,B2)-B1)*D('.12')+max(D(0),taxable-B2)*D('.22')
    ss=D(75000-h)*D('.062');med=D(75000-h)*D('.0145');net=D(75000-k-h)-tax-ss-med
    return dict(taxableIncome=taxable,federalTax=tax,socialSecurity=ss,medicare=med,netAnnual=net)
sal=salary(0,0);ded=salary(10000,2000)
for k,x in sal.items():val('salary.'+k,x)
for k,x in ded.items():val('deductions.'+k,x)
case('salary-2027','calculateSalary',[base],sal,'2027 single standard deduction $16,600; 10%, 12% and 22% slices; Social Security and Medicare on $75,000.',['irs2027','ssa','medicare'])
case('salary-deductions','calculateSalary',[base|dict(traditional401k=10000,healthInsurance=2000)],ded,'Federal wages reduced by both deductions; FICA wages reduced only by qualifying $2,000 cafeteria benefit.',['irs2027','ssa','retirementTax','cafeteria'])
case('salary-hourly','calculateSalary',[base|dict(mode='hourly',hourlyRate=30)],dict(annualSalary=62400,hourlyRate=30),'Gross hourly conversion: $30/hour × 40 hours/paid week × 52 paid weeks/year.',['irs2027'])
case('salary-medicare','calculateSalary',[base|dict(annualSalary=300000)],dict(medicare=5250),'300000 × 1.45% + (300000 − 200000) × 0.9%.',['medicare'])
# Balance sheet and monthly cash flow: exact integer arithmetic.
case('net-worth','calculateNetWorth',[dict(assets=357000,debts=240000,monthlySavings=0,monthlyDebtPaydown=0,assetReturnPercent=0,debtInterestPercent=0,years=1)],dict(current=117000,**{'series.last.netWorth':117000}),'12000 cash + 45000 investments + 300000 full property value − 240000 mortgage. Projection frozen at zero changes.',['netWorth'])
for transfer in [0,500]:
    case('budget-'+str(transfer),'calculateBudget',[dict(monthlyIncome=5000,categories=[dict(name='Housing',amount=1500),dict(name='Other expenses',amount=2200),dict(name='Savings transfer',amount=transfer)])],dict(expenses=3700+transfer,surplus=1300-transfer,remainingIncomeRate=(1300-transfer)/50),'Income minus all entered outflows, including explicit savings transfers; divide remainder by take-home income.',['budget'])
# Debt: reserve all minimums, then distribute extra in original priority; Decimal ledger.
debts=[dict(id='card',name='Credit card',balance=4200,rate=19.9,minimumPayment=120),dict(id='personal',name='Personal loan',balance=3500,rate=12,minimumPayment=110),dict(id='car',name='Car loan',balance=11000,rate=6.5,minimumPayment=265)]
debt_rows=[];debt_closed={}
for method in ['snowball','avalanche']:
    order=sorted(range(3),key=lambda j:(-debts[j]['rate'],debts[j]['balance']) if method=='avalanche' else (debts[j]['balance'],))
    balances=[D(d['balance']) for d in debts];interest=D(0);n=0;closed={};first=[]
    while sum(balances)>D('1e-30'):
        n+=1;payments=[D(0)]*3;available=D(800)
        for j,d in enumerate(debts):
            inc=balances[j]*D(str(d['rate']))/1200;interest+=inc;balances[j]+=inc
        for j,d in enumerate(debts):
            p=min(balances[j],D(d['minimumPayment']));balances[j]-=p;payments[j]+=p;available-=p
        for j in order:
            p=min(balances[j],available);balances[j]-=p;payments[j]+=p;available-=p
        if n==1:first=payments[:]
        for j,b in enumerate(balances):
            if b==0 and j not in closed:closed[j]=n
    debt_closed[method]=closed;val('debt.'+method+'Interest',interest);val('debt.'+method+'Months',n)
    case('debt-'+method,'calculateDebtSnowball',[dict(debts=debts,monthlyBudget=800,method=method)],dict(months=n,totalInterest=interest),'Decimal interest; minimums reserved across all debts; remaining budget assigned in fixed initial priority, including same-month payoff leftovers.',['debt'])
    debt_rows.append([method.title(),n,interest])
# Loan: independent closed-form balances until final payment, then exact cap.
loan_series={};loan_totals=[]
for payment in [300,400]:
    rows=[[0,D(10000)]];ledger=[];interest=D(0);n=0
    while rows[-1][1]>D('1e-30'):
        n+=1;opening=rows[-1][1];inc=opening/D(100);paid=min(D(payment),opening+inc);end=opening+inc-paid
        ledger.append([n,paid,inc,paid-inc,end]);rows.append([n,end]);interest+=inc
    loan_series[payment]=rows;loan_totals.append([payment,n,interest,ledger[-1][1]])
    val(f'loan.{payment}Interest',interest)
    case('loan-'+str(payment),'simulateLoan',[10000,12,payment],dict(months=n,interest=interest,totalPaid=10000+interest),'Monthly opening balance × 1%; cap last payment at balance plus interest.',['mortgage'])
val('loan.saved',values['loan.300Interest']-values['loan.400Interest'])
# Retirement: policy arithmetic distinct from deterministic engine and from historical studies.
assert (D(100000)*D('1.2')-10000)*D('.8')-10000==78000
assert (D(100000)*D('.8')-10000)*D('1.2')-10000==74000
nest=fv(25000,800,7,420);need=D(4000)*D('1.03')**35
val('retirement.nest',nest);val('retirement.need',need);val('retirement.monthly',nest*D('.04')/12)
case('retirement','calculateRetirement',[dict(currentAge=30,retirementAge=65,currentSavings=25000,monthlyContribution=800,annualReturnPercent=7,monthlyNeed=4000,inflationPercent=3,withdrawalRatePercent=4,lifeExpectancy=90)],dict(nestEgg=nest,monthlyNeedAtRetirement=need,safeMonthlyWithdrawal=nest*D('.04')/12,exceedsTarget=False),'Accumulation geometric sum, 420 end-month deposits; today-dollar need × 1.03^35; initial-rate arithmetic separate from spending.',['bengen','trinity'])
# Rent/buy intentionally zero rates to expose equal-resource bookkeeping without forecasts.
rb=dict(homePrice=120000,downPaymentPercent=20,mortgageRatePercent=0,monthlyRent=800,appreciationPercent=0,investmentReturnPercent=0,rentIncreasePercent=0,loanTermYears=10,annualPropertyTax=0,annualInsurance=0,annualMaintenance=0,closingCostPercent=0,monthlyRenterInsurance=0,yearsToStay=11)
for year in [1,10,11]:
    buyer=24000+min(year,10)*9600+max(year-10,0)*9600
    case('rent-buy-'+str(year),'calculateRentVsBuy',[rb|dict(yearsToStay=year)],dict(monthlyMortgage=800,buyAtHorizon=buyer,rentAtHorizon=24000),'Zero-rate mortgage principal falls $800/month for 120 months; buyer invests freed $800 after payoff; renter keeps $24,000 initial portfolio.',['housing'])
case('rent-buy-cheaper-owner','calculateRentVsBuy',[rb|dict(yearsToStay=1,monthlyRent=1000)],dict(buyAtHorizon=36000,rentAtHorizon=24000),'Buyer equity 33600 + 12 × 200 invested monthly cost difference.',['housing'])
case('rent-buy-cheaper-renter','calculateRentVsBuy',[rb|dict(yearsToStay=1,monthlyRent=400)],dict(buyAtHorizon=33600,rentAtHorizon=28800),'Renter portfolio 24000 + 12 × 400 invested monthly cost difference.',['housing'])
# Goal: discounted future value gap divided by independently summed deposit growth.
for year in [1,2,3]:
    case('savings-zero-'+str(year),'calculateSavingsGoal',[dict(goalAmount=12000,alreadySaved=3000,annualReturnPercent=0,years=year)],dict(monthlyRequired=9000/(year*12)),'(12000 − 3000) / number of months.',['savings'])
r=D(4)/1200;factor=sum((1+r)**k for k in range(48));deposit=(50000-D(5000)*(1+r)**48)/factor;growth=50000-5000-deposit*48
val('savings.deposit',deposit);val('savings.growth',growth);val('savings.new',deposit*48)
case('savings-growth','calculateSavingsGoal',[dict(goalAmount=50000,alreadySaved=5000,annualReturnPercent=4,years=4)],dict(monthlyRequired=deposit,interestEarned=growth,**{'series.last.value':50000}),'Future-value gap divided by end-month deposit geometric sum.',['savings'])
case('savings-growth-funded','calculateSavingsGoal',[dict(goalAmount=10000,alreadySaved=9000,annualReturnPercent=12,years=1)],dict(monthlyRequired=0,alreadyThere=False,**{'series.last.value':D(9000)*D('1.01')**12}),'9000 × 1.01^12 exceeds 10000; initial balance remains below target.',['savings'])
val('savings.growthFunded',D(9000)*D('1.01')**12)
# Real/nominal and yield conversions, exact ratio rather than rate subtraction.
nom=D(10000)*D('1.07')**10;real=nom/D('1.03')**10
val('real.nominal',nom);val('real.value',real);val('real.rate',(D('1.07')/D('1.03')-1)*100);val('real.target',D(10000)*D('1.03')**10)
case('nominal-real','calculateInvestment',[dict(startingAmount=10000,monthlyContribution=0,annualReturnPercent=7,years=10,compoundingFrequency='annually',inflationPercent=3)],dict(finalValue=nom,realFutureValue=real),'10000 × 1.07^10, deflated by 1.03^10.',['inflation'])
nominal5=(D('1.05')**(D(1)/12)-1)*1200;effective12=(D('1.01')**12-1)*100
val('apy.nominal5',nominal5);val('apy.effective12',effective12)
case('apy-annual','calculateInvestment',[dict(startingAmount=10000,monthlyContribution=0,annualReturnPercent=5,years=1,compoundingFrequency='annually')],dict(finalValue=10500),'5% effective annual yield represented using annual frequency.',['apy'])
case('apy-monthly-equivalent','calculateInvestment',[dict(startingAmount=10000,monthlyContribution=0,annualReturnPercent=nominal5,years=1,compoundingFrequency='monthly')],dict(finalValue=10500),'Nominal annual equivalent = 12 × ((1.05)^(1/12) − 1); percent input × 100.',['apy'])

# ---- Added guides (December 2026). Same independent Decimal approach. ----
def loan_sim(balance, percent, payment):
    bal=D(balance);r=D(str(percent))/1200;n=0;interest=D(0);ledger=[]
    while bal>D('1e-30') and n<1200:
        n+=1;inc=bal*r;paid=min(D(payment),bal+inc);bal=bal+inc-paid;interest+=inc;ledger.append([n,paid,inc,paid-inc,bal])
    return n,interest,ledger
# Affordability: full monthly housing cost at three prices, 10% down.
afford_rows=[]
for price in [300000,350000,400000]:
    down=price//10;loan=price-down;pi=pv_payment(loan,RATE30,360)
    tax=D(price)*D('0.012');ins=D(1800);pmi=D(loan)*D('0.005')/12
    total=pi+tax/12+ins/12+pmi
    afford_rows.append([f'${price//1000}k',pi,tax/12+ins/12,pmi,total])
    val(f'afford.pi{price//1000}',pi);val(f'afford.total{price//1000}',total)
    case(f'afford-{price//1000}','calculateMortgage',[dict(homePrice=price,downPayment=down,annualRatePercent=RATE30,termYears=30,annualPropertyTax=float(tax),annualInsurance=1800,monthlyPmi=float(pmi))],dict(monthlyPayment=pi,estimatedMonthlyCost=total),'Principal and interest from the discounted-payment formula, plus property tax (1.2% of price) / 12, $1,800 insurance / 12 and PMI at 0.5% of the loan per year / 12.',['housing','pmi'])
val('afford.cap',2800)
# 15 vs 30 years on the same $320,000 loan.
pay15=pv_payment(320000,RATE15,180);_,int15,_=loan_sim(320000,RATE15,pay15)
n30x,int30x,_=loan_sim(320000,RATE30,pay15)
val('term.pay15',pay15);val('term.int15',int15);val('term.int30x',int30x);val('term.months30x',n30x)
case('term-15','calculateMortgage',[dict(homePrice=400000,downPayment=80000,annualRatePercent=RATE15,termYears=15)],dict(monthlyPayment=pay15,totalInterest=int15,**{'months.last.balance':0}),f'Discounted-payment formula at {RATE15}% / 12 over 180 months; interest summed from the monthly ledger.',['mortgage'])
case('term-30-extra','simulateLoan',[320000,RATE30,float(pay15)],dict(months=n30x,interest=int30x),f'30-year loan at {RATE30}% paid with the 15-year payment amount; final payment capped at the amount due.',['mortgage','recast'])
def bal_after(principal,percent,payment,months):
    r=D(str(percent))/1200;return max(D(0),D(principal)*(1+r)**months-D(payment)*sum((1+r)**k for k in range(months)))
val('term.more15',pay15-pay);val('term.saved15',D(values['mortgage.totalInterest'])-int15)
val('term.left30',bal_after(320000,RATE30,pay,120));val('term.left15',bal_after(320000,RATE15,pay15,120))
# Retirement need: income gap divided by an initial withdrawal rate, then a projection.
rt_rows=[[r,D(36000)/(D(str(r))/100)] for r in ['3.5','4','5']]
for r,t in rt_rows: val(f'retireNeed.target{r}',t)
nest2=fv(50000,1000,7,360);need2=D(3000)*D('1.03')**30;target2=need2*12/D('0.04')
val('retireNeed.nest',nest2);val('retireNeed.need',need2);val('retireNeed.target',target2);val('retireNeed.nestToday',nest2/D('1.03')**30);val('retireNeed.monthly',nest2*D('0.04')/12)
case('retire-need','calculateRetirement',[dict(currentAge=35,retirementAge=65,currentSavings=50000,monthlyContribution=1000,annualReturnPercent=7,monthlyNeed=5000,monthlyOtherIncome=2000,inflationPercent=3,withdrawalRatePercent=4,lifeExpectancy=90)],dict(nestEgg=nest2,monthlyNeedAtRetirement=need2,safeMonthlyWithdrawal=nest2*D('0.04')/12,exceedsTarget=False),'360 end-month deposits at 7% / 12 on $50,000; $3,000 today grown 3% a year for 30 years; 4% of the projected balance / 12.',['retirement','socialSecurityPlanning'])
# Emergency fund: essential spending and the deposit needed at zero return.
ess=[['Housing',1500],['Food',600],['Transportation',400],['Utilities',300],['Insurance',250],['Minimum debt payments',150]]
plan=[]
for goal,years in [(9600,1),(9600,2),(19200,3)]:
    m=D(goal-2000)/(years*12);plan.append([f'${goal:,} in {years*12} months',goal,years*12,m])
    case(f'emergency-{goal}-{years}','calculateSavingsGoal',[dict(goalAmount=goal,alreadySaved=2000,annualReturnPercent=0,years=years)],dict(monthlyRequired=m),f'({goal} − 2000) / {years*12} months; no interest assumed.',['savings'])
val('emergency.dep12',plan[0][3]);val('emergency.dep24',plan[1][3]);val('emergency.dep36',plan[2][3])
# 50/30/20: compare a guideline split with an actual plan.
case('budget-503020','calculateBudget',[dict(monthlyIncome=5000,categories=[dict(name='Needs',amount=2900),dict(name='Wants',amount=1350),dict(name='Savings and extra debt payments',amount=750)])],dict(expenses=5000,surplus=0),'2900 + 1350 + 750 = 5000; every dollar assigned.',['budget'])
# Rent or buy with everyday numbers: a separate month-by-month run of both paths.
rv=dict(homePrice=400000,downPaymentPercent=20,mortgageRatePercent=RATE30,loanTermYears=30,annualPropertyTax=4800,annualInsurance=2000,annualMaintenance=4000,closingCostPercent=3,sellingCostPercent=6,appreciationPercent=3,monthlyRent=2200,rentIncreasePercent=3.5,monthlyRenterInsurance=20,investmentReturnPercent=7,yearsToStay=10)
def rent_or_buy(years,first_rent=2200):
    r=D(str(RATE30))/1200;pay=pv_payment(320000,RATE30,360);owed=D(320000);buyer=D(0);renter=D(92000);g=D(7)/1200;spent_buy=D(92000);spent_rent=D(0)
    for month in range(years*12):
        y=month//12;up=D('1.03')**y
        own=pay+D(10800)/12*up;rent=D(first_rent)*D('1.035')**y+20
        owed=owed*(1+r)-pay
        renter=renter*(1+g)+max(D(0),own-rent);buyer=buyer*(1+g)+max(D(0),rent-own)
        spent_buy+=own;spent_rent+=rent
    sale=D(400000)*D('1.03')**years*D('.94')
    return sale-owed+buyer,renter,pay
rent_rows=[]
for years in [3,5,10,20,30]:
    b,t,pay_rb=rent_or_buy(years);rent_rows.append([years,b,t])
    case(f'rent-real-{years}','calculateRentVsBuy',[rv|dict(yearsToStay=years)],dict(monthlyMortgage=pay_rb,buyAtHorizon=b,rentAtHorizon=t),'Monthly run of both paths: owner sells for 94% of a price growing 3% a year; whichever path costs less that month invests the gap at 7% / 12.',['housing'])
    val(f'rent.buy{years}',b);val(f'rent.rent{years}',t)
ahead=next(y for y in range(1,31) if rent_or_buy(y,2800)[0]>rent_or_buy(y,2800)[1])
val('rent.ahead2800',ahead)
case('rent-real-2800','calculateRentVsBuy',[rv|dict(monthlyRent=2800)],dict(breakevenYear=ahead),'First year-end when the owner, after selling, has more than the renter; starting rent $2,800.',['housing'])
val('rent.mortgage',pay_rb);val('rent.own',pay_rb+900)
# Credit card minimum: 1% of the balance plus the month's interest, at least $35.
def card_minimum(balance,apr):
    owed=D(balance);r=D(str(apr))/1200;n=0;interest=D(0);first=None
    while owed>0 and n<1200:
        inc=owed*r;due=min(owed+inc,max(D(35),owed/100+inc));first=first if first is not None else due
        owed=owed+inc-due if due<owed+inc else D(0);interest+=inc;n+=1
    return n,interest,first
min_n,min_i,min_first=card_minimum(5000,22)
val('card.firstInterest',D(5000)*22/1200);val('card.minMonths',min_n);val('card.minInterest',min_i);val('card.minFirst',min_first)
case('card-minimum','calculateCreditCardPayoff',[dict(mode='minimum',balance=5000,aprPercent=22,monthlyPayment=0)],{'chosen.months':min_n,'chosen.interest':min_i,'firstMinimum':min_first,'chosen.totalPaid':5000+min_i},'Each month: interest = balance × 22% / 12; payment = 1% of balance + interest, never below $35; last payment is what is owed.',['cardMinimums'])
card_rows=[['Minimum only',min_n,min_i]]
for payment in [150,200,250]:
    n,i,_=loan_sim(5000,22,payment);card_rows.append([f'${payment} a month',n,i]);val(f'card.months{payment}',n);val(f'card.interest{payment}',i)
    case(f'card-set-{payment}','calculateCreditCardPayoff',[dict(mode='fixed',balance=5000,aprPercent=22,monthlyPayment=payment)],{'chosen.months':n,'chosen.interest':i},'Same payment every month; interest = balance × 22% / 12; last payment is what is owed.',['debt'])

# ---- Charts and tables shown in the guides. ----
exhibit('mortgage','What each year’s payments cover',['Year','To the loan','To interest'],[[r[0],r[1],r[2]] for r in annual if r[0] in [1,10,20,30]],['number','money','money'],['mortgage'],'stacked',[1,2])
exhibit('afford','Full monthly cost at three home prices',['Home price','Loan payment','Tax and insurance','PMI','Total'],afford_rows,['text','money','money','money','money'],['afford-300','afford-350','afford-400'])
exhibit('term','The same $320,000 loan, three ways',['Loan','Monthly payment','Done in','Total interest'],[['30-year',values['mortgage.payment'],'30\u00a0years',values['mortgage.totalInterest']],['15-year',pay15,'15\u00a0years',int15],['30-year, paid faster',pay15,f'{n30x//12}\u00a0years {n30x%12}\u00a0months',int30x]],['text','money','text','money'],['mortgage','term-15','term-30-extra'])
exhibit('rent-buy','What you’d have after selling, or renting and investing',['Years','If you buy','If you rent'],rent_rows,['number','money','money'],[f'rent-real-{y}' for y in [3,5,10,20,30]],'line',[1,2])
exhibit('compound','$10,000 plus $500 a month at 7%',['Year','You put in','Total'],[[r[0],r[1],r[3]] for r in compound_rows],['number','money','money'],['compound-monthly'],'line',[1,2])
exhibit('savings-zero','Saving the last $9,000',['Time','Each month'],[['1 year',750],['2 years',375],['3 years',250]],['text','money'],['savings-zero-1','savings-zero-2','savings-zero-3'])
exhibit('real','$10,000 growing 7% a year, with 3% inflation',['Year','Your balance','What it buys at today’s prices'],[[y,D(10000)*D('1.07')**y,D(10000)*(D('1.07')/D('1.03'))**y] for y in [0,2,4,6,8,10]],['number','money','money'],['nominal-real'],'line',[1,2])
exhibit('apy','$10,000 for one year',['Rate','Added up','You end with'],[['5% rate','Once a year',10500],['5% rate','Monthly',D(10000)*(1+D(5)/1200)**12],['5% APY','Any way',10500]],['text','text','money'],['apy-annual'])
exhibit('pay-periods','$30 an hour, full time',['How often you’re paid','Pay before tax'],[['A year',62400],['A month',5200],['Twice a month',2600],['Every 2 weeks',2400],['A week',1200]],['text','money'],['salary-hourly'])
exhibit('salary','Where a $75,000 salary goes in 2027',['Part','Amount'],[['Take-home pay',sal['netAnnual']],['Federal income tax',sal['federalTax']],['Social Security',sal['socialSecurity']],['Medicare',sal['medicare']]],['text','money'],['salary-2027'],'bars',[1])
exhibit('gross','The same salary with a 401(k) and health insurance',['Part','Amount'],[['Take-home pay',ded['netAnnual']],['401(k)',10000],['Health insurance',2000],['Federal income tax',ded['federalTax']],['Social Security',ded['socialSecurity']],['Medicare',ded['medicare']]],['text','money'],['salary-deductions'],'bars',[1])
exhibit('budget','A $5,000 month',['Where it goes','Amount'],[['Housing',1500],['Everything else you spend',2200],['Savings',500],['Left over',800]],['text','money'],['budget-500'],'bars',[1])
exhibit('rule-plan','The rule next to a real month',['Part','The rule','This month'],[['Needs',2500,2900],['Wants',1500,1350],['Saving',1000,750]],['text','money','money'],['budget-503020'])
exhibit('debt','$18,700 of debt, $800 a month',['','Snowball','Avalanche'],[['First debt gone in',f"{min(debt_closed['snowball'].values())} months",f"{min(debt_closed['avalanche'].values())} months"],['All paid off in',f"{debt_rows[0][1]} months",f"{debt_rows[1][1]} months"],['Total interest',f"${debt_rows[0][2]:,.0f}",f"${debt_rows[1][2]:,.0f}"]],['text','text','text'],['debt-snowball','debt-avalanche'])
exhibit('loan','What you still owe on a $10,000 loan',['Month','Paying $300','Paying $400'],[[n,loan_series[300][min(n,41)][1],loan_series[400][min(n,29)][1]] for n in [0,6,12,18,24,29,36,41]],['number','money','money'],['loan-300','loan-400'],'line',[1,2])
exhibit('card','A $5,000 balance at 22% APR',['You pay','Paid off in','Total interest'],[[r[0],f'{r[1]//12} years'+(f' {r[1]%12} months' if r[1]%12 else ''),r[2]] for r in card_rows],['text','text','money'],['card-minimum','card-set-150','card-set-200','card-set-250'])
exhibit('net-worth','A home with a mortgage',['Item','Amount'],[['Cash',12000],['Investments',45000],['Home',300000],['Mortgage',-240000],['Net worth',117000]],['text','money'],['net-worth'])
exhibit('emergency-plan','Two ways to reach $9,600 with $2,000 saved',['Time','Save each month'],[['12 months',plan[0][3]],['24 months',plan[1][3]]],['text','money'],['emergency-9600-1','emergency-9600-2'])
exhibit('retire-target','Savings needed to give you $3,000 a month',['Take out in the first year','You’d need'],[['3.5%',rt_rows[0][1]],['4%',rt_rows[1][1]],['5%',rt_rows[2][1]]],['text','money'],['retire-need'])
exhibit('retirement-rates','Taking money out of $750,000',['Share in the first year','A year','A month'],[[f'{r}%',D(750000)*r/100,D(750000)*r/1200] for r in [3,4,5]],['text','money','money'],['retirement'])

known={c['id'] for c in cases}
for key,e in exhibits.items():
    assert set(e['caseIds'])<=known,(key,e['caseIds'])
Path('lib/guides/fixtures.json').write_text(json.dumps(dict(generatedBy='scripts/generate-guide-fixtures.py',basis='Python Decimal precision 50; independent inputs and arithmetic; no production imports.',values=values,cases=cases,exhibits=exhibits),indent=2,default=lambda x:float(x))+'\n')
print(f'{len(cases)} independent cases; {len(exhibits)} exhibits; {len(values)} reusable values')
