import { TrendingDown } from "lucide-react";
import { SectionContainer } from "@/components/SectionContainer";
import StatementReport from "./statementreport";
import { useExpenseReport } from "./queries";

const ExpenseStatementPage = () => (
  <SectionContainer>
    <StatementReport label="Expense" useReport={useExpenseReport} icon={TrendingDown} />
  </SectionContainer>
);

export default ExpenseStatementPage;