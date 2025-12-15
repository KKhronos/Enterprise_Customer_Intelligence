import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import DashboardLayout from "./components/DashboardLayout";

// Pages
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import CustomerDetail from "./pages/CustomerDetail";
import CustomerProfile from "./pages/CustomerProfile";
import CorporateTree from "./pages/CorporateTree";
import Opportunities from "./pages/Opportunities";
import Deals from "./pages/Deals";
import News from "./pages/News";
import DataImport from "./pages/DataImport";
import AIAnalysis from "./pages/AIAnalysis";

// v2.2 Pages
import DnbImport from "./pages/DnbImport";
import GeographicMap from "./pages/GeographicMap";
import OpportunityPipeline from "./pages/OpportunityPipeline";
import GroupOpportunities from "./pages/GroupOpportunities";

// v3.1 Pages
import CustomerDynamics from "./pages/CustomerDynamics";
import AIMatching from "./pages/AIMatching";
import DecisionSupport from "./pages/DecisionSupport";

// v3.2 Pages
import Competitors from "./pages/Competitors";

function Router() {
  return (
    <DashboardLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/customers" component={Customers} />
        <Route path="/customers/:id" component={CustomerDetail} />
        <Route path="/profile/:id" component={CustomerProfile} />
        <Route path="/corporate-tree" component={CorporateTree} />
        <Route path="/opportunities" component={Opportunities} />
        <Route path="/deals" component={Deals} />
        <Route path="/news" component={News} />
        <Route path="/import" component={DataImport} />
        <Route path="/ai-analysis" component={AIAnalysis} />
        {/* v2.2 Routes */}
        <Route path="/dnb-import" component={DnbImport} />
        <Route path="/geographic-map" component={GeographicMap} />
        <Route path="/opportunity-pipeline" component={OpportunityPipeline} />
        <Route path="/group-opportunities" component={GroupOpportunities} />
        {/* v3.1 Routes */}
        <Route path="/customer-dynamics" component={CustomerDynamics} />
        <Route path="/ai-matching" component={AIMatching} />
        <Route path="/decision-support" component={DecisionSupport} />
        {/* v3.2 Routes */}
        <Route path="/competitors" component={Competitors} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <LanguageProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
