// import { SectionContainer } from "@/components/SectionContainer";

// import DashboardHome from "./DashboardHome";
// // import ChartListView from "../chart-account/dashboard-chart-list";
// import FinancialDashboardPage from "./financial-dashboard-page";
// import MonthlyDebitChart from "@/features/dashboad-debit-gl/monthly-debit-summary";
// import CashFlowReport from "@/features/dashboad-debit-gl/cashflow-statement";

// const DashboardExpenseIncomeIndex = () => {
//   return (
//     <SectionContainer>
     
//       <DashboardHome  />
//       <FinancialDashboardPage></FinancialDashboardPage>
//       <MonthlyDebitChart></MonthlyDebitChart>
//       <CashFlowReport></CashFlowReport>
//     </SectionContainer>
//   );
// };

// export default DashboardExpenseIncomeIndex;

import { SectionContainer } from "@/components/SectionContainer";
import DashboardHome from "./DashboardHome";
import FinancialDashboardPage from "./financial-dashboard-page";
import MonthlyDebitChart from "@/features/dashboad-debit-gl/monthly-debit-summary";
import CashFlowReport from "@/features/dashboad-debit-gl/cashflow-statement";
import { GlobalFilterProvider } from "../../global-filter-date/global-filter-date";
import GlobalFilterBar from "../../global-filter-date/global-filter-bar";

const DashboardExpenseIncomeIndex = () => {
  return (
    <GlobalFilterProvider>
      <SectionContainer>
        <GlobalFilterBar />
        <DashboardHome />
        <FinancialDashboardPage />
        <MonthlyDebitChart />
        <CashFlowReport />
      </SectionContainer>
    </GlobalFilterProvider>
  );
};

export default DashboardExpenseIncomeIndex;
