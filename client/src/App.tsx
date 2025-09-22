import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Router, Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import Home from "@/pages/home";
import History from "@/pages/history";
import NearbyBranches from "@/pages/nearby-branches";
import GetInvolved from "@/pages/get-involved";
import Resources from "@/pages/resources";
import UpcomingEvents from "@/pages/upcoming-events";
import News from "@/pages/news";
import Contact from "@/pages/contact";
import Donate from "@/pages/donate";
import About from "@/pages/about";
import MembershipApplication from "@/pages/membership-application";
import PaymentOptions from "@/pages/payment-options";
import PaymentSuccess from "@/pages/payment-success";
import KnowTheIssues from "@/pages/know-the-issues";
import EmploymentDiscriminationForm from "@/pages/employment-discrimination-form";
import GeneralDiscriminationForm from "@/pages/general-discrimination-form";
import PoliceComplaintForm from "@/pages/police-complaint-form";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  
  return null;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router>
          <ScrollToTop />
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/about" component={About} />
            <Route path="/history" component={History} />
            <Route path="/related-organizations" component={NearbyBranches} />
            <Route path="/get-involved" component={GetInvolved} />
            <Route path="/resources" component={Resources} />
            <Route path="/events" component={UpcomingEvents} />
            <Route path="/news" component={News} />
            <Route path="/contact" component={Contact} />
            <Route path="/donate" component={Donate} />
            <Route path="/membership-application" component={MembershipApplication} />
            <Route path="/payment-options" component={PaymentOptions} />
            <Route path="/payment-success" component={PaymentSuccess} />
            <Route path="/know-the-issues" component={KnowTheIssues} />
            <Route path="/employment-discrimination-form" component={EmploymentDiscriminationForm} />
            <Route path="/general-discrimination-form" component={GeneralDiscriminationForm} />
            <Route path="/police-complaint-form" component={PoliceComplaintForm} />
            <Route component={NotFound} />
          </Switch>
        </Router>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
