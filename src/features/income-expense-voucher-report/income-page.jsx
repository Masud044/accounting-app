import { TrendingUp } from "lucide-react";
import { SectionContainer } from "@/components/SectionContainer";
import StatementReport from "./statementreport";
import { useIncomeReport } from "./queries";

const IncomeStatementPage = () => (
  <SectionContainer>
    <StatementReport label="Income" useReport={useIncomeReport} icon={TrendingUp} />
  </SectionContainer>
);

export default IncomeStatementPage;