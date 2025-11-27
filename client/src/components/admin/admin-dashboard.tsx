import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Users, 
  Building2, 
  CreditCard, 
  TrendingUp, 
  UserCheck, 
  UserX, 
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Plus
} from "lucide-react";
import { Link } from "wouter";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const mockRevenueData = [
  { month: "Jan", revenue: 245000 },
  { month: "Feb", revenue: 280000 },
  { month: "Mar", revenue: 320000 },
  { month: "Apr", revenue: 290000 },
  { month: "May", revenue: 350000 },
  { month: "Jun", revenue: 410000 },
];

const mockAttendanceData = [
  { day: "Mon", attendance: 145 },
  { day: "Tue", attendance: 132 },
  { day: "Wed", attendance: 156 },
  { day: "Thu", attendance: 148 },
  { day: "Fri", attendance: 167 },
  { day: "Sat", attendance: 189 },
  { day: "Sun", attendance: 98 },
];

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ElementType;
  description?: string;
}

function StatsCard({ title, value, change, icon: Icon, description }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {change !== undefined && (
          <div className="flex items-center gap-1 mt-1">
            {change >= 0 ? (
              <ArrowUpRight className="h-4 w-4 text-success" />
            ) : (
              <ArrowDownRight className="h-4 w-4 text-destructive" />
            )}
            <span className={`text-sm ${change >= 0 ? 'text-success' : 'text-destructive'}`}>
              {Math.abs(change)}%
            </span>
            <span className="text-sm text-muted-foreground">vs last month</span>
          </div>
        )}
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

export function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const { data: recentPayments } = useQuery({
    queryKey: ["/api/payments", { limit: 5 }],
  });

  const { data: recentMembers } = useQuery({
    queryKey: ["/api/members", { limit: 5 }],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening at your gyms.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/dashboard/members">
            <Button data-testid="button-add-member">
              <Plus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Members"
          value={stats?.totalMembers || 247}
          change={12}
          icon={Users}
        />
        <StatsCard
          title="Active Gyms"
          value={stats?.activeGyms || 3}
          icon={Building2}
        />
        <StatsCard
          title="Monthly Revenue"
          value={`KES ${(stats?.monthlyRevenue || 410000).toLocaleString()}`}
          change={18}
          icon={CreditCard}
        />
        <StatsCard
          title="Today's Check-ins"
          value={stats?.todayCheckins || 67}
          change={5}
          icon={Calendar}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the past 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueData}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis 
                    dataKey="month" 
                    className="text-muted-foreground"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    className="text-muted-foreground"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                    formatter={(value: number) => [`KES ${value.toLocaleString()}`, 'Revenue']}
                  />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Attendance</CardTitle>
            <CardDescription>Check-ins per day this week</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={mockAttendanceData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <YAxis 
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                    labelStyle={{ color: 'hsl(var(--foreground))' }}
                  />
                  <Bar 
                    dataKey="attendance" 
                    fill="hsl(var(--primary))" 
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Recent Payments</CardTitle>
              <CardDescription>Latest transactions</CardDescription>
            </div>
            <Link href="/dashboard/payments">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "John Kamau", amount: 5000, status: "completed", plan: "Premium" },
                { name: "Mary Wanjiku", amount: 2500, status: "completed", plan: "Basic" },
                { name: "Peter Otieno", amount: 10000, status: "pending", plan: "Elite" },
                { name: "Grace Muthoni", amount: 5000, status: "completed", plan: "Premium" },
                { name: "David Kiprop", amount: 2500, status: "failed", plan: "Basic" },
              ].map((payment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  data-testid={`payment-row-${index}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {payment.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">{payment.name}</p>
                      <p className="text-sm text-muted-foreground">{payment.plan}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">KES {payment.amount.toLocaleString()}</p>
                    <Badge
                      variant={
                        payment.status === "completed" ? "default" :
                        payment.status === "pending" ? "secondary" : "destructive"
                      }
                      className="text-xs"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <div>
              <CardTitle>Membership Status</CardTitle>
              <CardDescription>Overview of member statuses</CardDescription>
            </div>
            <Link href="/dashboard/members">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-lg bg-success/10 border border-success/20">
                <div className="flex items-center gap-3">
                  <UserCheck className="h-8 w-8 text-success" />
                  <div>
                    <p className="font-medium text-success">Active Members</p>
                    <p className="text-sm text-muted-foreground">Currently subscribed</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-success">189</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-warning/10 border border-warning/20">
                <div className="flex items-center gap-3">
                  <Calendar className="h-8 w-8 text-warning" />
                  <div>
                    <p className="font-medium text-warning">Expiring Soon</p>
                    <p className="text-sm text-muted-foreground">Within 7 days</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-warning">23</span>
              </div>
              
              <div className="flex items-center justify-between p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                <div className="flex items-center gap-3">
                  <UserX className="h-8 w-8 text-destructive" />
                  <div>
                    <p className="font-medium text-destructive">Expired</p>
                    <p className="text-sm text-muted-foreground">Need renewal</p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-destructive">35</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
