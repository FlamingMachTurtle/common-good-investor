export interface InvestmentParams {
  initialAmount: number;
  monthlyContribution: number;
  years: number;
  interestRate: number; // Annual return rate in %
  portfolioType: PortfolioType;
}

export enum PortfolioType {
  CONSERVATIVE = 'Conservative (Bonds/Stable)',
  BALANCED = 'Balanced (Index Funds/Mix)',
  AGGRESSIVE = 'Aggressive (Growth Stocks)',
  ETHICAL = 'Ethical/ESG (Sustainable Growth)'
}

export interface YearlyResult {
  year: number;
  amount: number;
  invested: number;
  savingsAmount: number; // For comparison with standard savings/cash
}

export interface ImpactAnalysis {
  message: string;
  philanthropyOptions: string[];
  sustainabilityScore: number;
}