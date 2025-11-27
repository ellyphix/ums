import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  CreditCard, 
  Lock, 
  Calendar, 
  Target,
  Trophy,
  Clock,
  FileText,
  ArrowRight,
  QrCode,
  Eye,
  EyeOff
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Link } from "wouter";

export function ClientDashboard() {
  const { user } = useAuth();
  const [showPin, setShowPin] = useState(false);

  const { data: membership, isLoading } = useQuery({
    queryKey: ["/api/client/membership"],
  });

  const mockMembership = {
    plan: "Premium",
    status: "active",
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    daysRemaining: 45,
    gym: "Nexus Gym - Westlands",
    coach: "Coach Michael",
  };

  const mockLocker = {
    number: "L-042",
    pin: "4829",
    status: "assigned",
    location: "Men's Locker Room - Section B",
  };

  const mockGoals = [
    { id: "1", name: "Lose 5kg", target: 5, current: 3.5, unit: "kg", progress: 70 },
    { id: "2", name: "Bench Press 80kg", target: 80, current: 65, unit: "kg", progress: 81 },
    { id: "3", name: "Run 5km under 25min", target: 25, current: 28, unit: "min", progress: 55 },
  ];

  const mockRecentPayments = [
    { id: "1", date: "2024-12-01", amount: 5000, description: "Monthly Premium Plan", status: "completed" },
    { id: "2", date: "2024-11-01", amount: 5000, description: "Monthly Premium Plan", status: "completed" },
    { id: "3", date: "2024-10-01", amount: 5000, description: "Monthly Premium Plan", status: "completed" },
  ];

  const mockAttendance = {
    thisMonth: 18,
    lastMonth: 22,
    streak: 5,
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user?.firstName}!
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your fitness journey and stay motivated.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Membership Status</CardTitle>
              <Badge 
                className={
                  mockMembership.status === "active" 
                    ? "bg-success text-success-foreground" 
                    : "bg-warning text-warning-foreground"
                }
              >
                {mockMembership.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-2xl font-bold">{mockMembership.plan} Plan</p>
                <p className="text-sm text-muted-foreground">{mockMembership.gym}</p>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <span className="text-muted-foreground">
                  Expires: {new Date(mockMembership.endDate).toLocaleDateString()}
                </span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Days remaining</span>
                  <span className="font-medium">{mockMembership.daysRemaining} days</span>
                </div>
                <Progress value={(mockMembership.daysRemaining / 365) * 100} className="h-2" />
              </div>
              <Link href="/dashboard/membership">
                <Button variant="outline" className="w-full" data-testid="button-view-membership">
                  View Details
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-info/10 rounded-full -mr-16 -mt-16" />
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Locker</CardTitle>
              <Badge variant="outline" className="border-info text-info">
                {mockLocker.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl bg-info/10 flex items-center justify-center">
                  <Lock className="h-8 w-8 text-info" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-mono">{mockLocker.number}</p>
                  <p className="text-sm text-muted-foreground">{mockLocker.location}</p>
                </div>
              </div>
              <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Access PIN</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPin(!showPin)}
                    data-testid="button-toggle-pin"
                  >
                    {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-2xl font-bold font-mono tracking-widest">
                  {showPin ? mockLocker.pin : "••••"}
                </p>
              </div>
              <Link href="/dashboard/locker">
                <Button variant="outline" className="w-full" data-testid="button-view-locker">
                  <QrCode className="mr-2 h-4 w-4" />
                  View QR Code
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-success/10 rounded-full -mr-16 -mt-16" />
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Attendance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-xl bg-success/10 flex items-center justify-center">
                  <Trophy className="h-8 w-8 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{mockAttendance.streak} Day Streak!</p>
                  <p className="text-sm text-muted-foreground">Keep it up!</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-muted/50 text-center">
                  <p className="text-2xl font-bold">{mockAttendance.thisMonth}</p>
                  <p className="text-xs text-muted-foreground">This Month</p>
                </div>
                <div className="p-3 rounded-lg bg-muted/50 text-center">
                  <p className="text-2xl font-bold">{mockAttendance.lastMonth}</p>
                  <p className="text-xs text-muted-foreground">Last Month</p>
                </div>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
                <span className="text-sm">Your coach: <strong>{mockMembership.coach}</strong></span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                My Goals
              </CardTitle>
              <CardDescription>Track your fitness objectives</CardDescription>
            </div>
            <Link href="/dashboard/goals">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockGoals.map((goal) => (
                <div
                  key={goal.id}
                  className="p-4 rounded-lg bg-muted/50 space-y-3"
                  data-testid={`goal-row-${goal.id}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{goal.name}</p>
                    <span className="text-sm text-muted-foreground">
                      {goal.current} / {goal.target} {goal.unit}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <Progress value={goal.progress} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{goal.progress}% complete</span>
                      {goal.progress >= 70 && (
                        <span className="text-success flex items-center gap-1">
                          <Trophy className="h-3 w-3" />
                          Almost there!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Recent Payments
              </CardTitle>
              <CardDescription>Your payment history</CardDescription>
            </div>
            <Link href="/dashboard/invoices">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockRecentPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                  data-testid={`payment-row-${payment.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{payment.description}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(payment.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">KES {payment.amount.toLocaleString()}</p>
                    <Badge variant="default" className="text-xs bg-success text-success-foreground">
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Link href="/dashboard/membership">
                <Button className="w-full" data-testid="button-make-payment">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Make Payment
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
