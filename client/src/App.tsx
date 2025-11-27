import { Switch, Route, Redirect } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/lib/auth";
import { ThemeProvider } from "@/lib/theme";
import { DashboardLayout } from "@/components/dashboard-layout";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing";
import LoginPage from "@/pages/login";
import SignupPage from "@/pages/signup";
import DashboardPage from "@/pages/dashboard/index";
import GymsPage from "@/pages/dashboard/gyms";
import MembersPage from "@/pages/dashboard/members";
import CoachesPage from "@/pages/dashboard/coaches";
import LockersPage from "@/pages/dashboard/lockers";
import PaymentsPage from "@/pages/dashboard/payments";
import MessagesPage from "@/pages/dashboard/messages";
import AnalyticsPage from "@/pages/dashboard/analytics";
import SettingsPage from "@/pages/dashboard/settings";
import ProfilePage from "@/pages/dashboard/profile";
import MembershipPage from "@/pages/dashboard/membership";
import LockerPage from "@/pages/dashboard/locker";
import InvoicesPage from "@/pages/dashboard/invoices";
import GoalsPage from "@/pages/dashboard/goals";
import { Skeleton } from "@/components/ui/skeleton";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 w-64">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 w-64">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      </div>
    );
  }

  if (user) {
    return <Redirect to="/dashboard" />;
  }

  return <>{children}</>;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      
      <Route path="/login">
        <PublicRoute>
          <LoginPage />
        </PublicRoute>
      </Route>
      
      <Route path="/signup">
        <PublicRoute>
          <SignupPage />
        </PublicRoute>
      </Route>

      <Route path="/dashboard">
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/gyms">
        <ProtectedRoute>
          <GymsPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/members">
        <ProtectedRoute>
          <MembersPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/coaches">
        <ProtectedRoute>
          <CoachesPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/clients">
        <ProtectedRoute>
          <MembersPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/lockers">
        <ProtectedRoute>
          <LockersPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/payments">
        <ProtectedRoute>
          <PaymentsPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/messages">
        <ProtectedRoute>
          <MessagesPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/analytics">
        <ProtectedRoute>
          <AnalyticsPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/settings">
        <ProtectedRoute>
          <SettingsPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/profile">
        <ProtectedRoute>
          <ProfilePage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/membership">
        <ProtectedRoute>
          <MembershipPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/locker">
        <ProtectedRoute>
          <LockerPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/invoices">
        <ProtectedRoute>
          <InvoicesPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/goals">
        <ProtectedRoute>
          <GoalsPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/attendance">
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      </Route>

      <Route path="/dashboard/notes">
        <ProtectedRoute>
          <DashboardPage />
        </ProtectedRoute>
      </Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
