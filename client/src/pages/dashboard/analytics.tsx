import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  Building2
} from "lucide-react";
import { useState } from "react";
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
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line
} from "recharts";

const mockRevenueData = [
  { month: "Jul", revenue: 280000, members: 180 },
  { month: "Aug", revenue: 320000, members: 195 },
  { month: "Sep", revenue: 290000, members: 188 },
  { month: "Oct", revenue: 350000, members: 210 },
  { month: "Nov", revenue: 410000, members: 235 },
  { month: "Dec", revenue: 380000, members: 247 },
];

const mockMembershipData = [
  { name: "Active", value: 189, color: "hsl(var(--success))" },
  { name: "Expiring", value: 23, color: "hsl(var(--warning))" },
  { name: "Expired", value: 35, color: "hsl(var(--destructive))" },
];

const mockAttendanceHeatmap = [
  { hour: "6am", Mon: 12, Tue: 15, Wed: 18, Thu: 14, Fri: 20, Sat: 25, Sun: 8 },
  { hour: "8am", Mon: 35, Tue: 42, Wed: 38, Thu: 40, Fri: 45, Sat: 55, Sun: 15 },
  { hour: "10am", Mon: 28, Tue: 32, Wed: 30, Thu: 35, Fri: 38, Sat: 62, Sun: 20 },
  { hour: "12pm", Mon: 22, Tue: 25, Wed: 28, Thu: 24, Fri: 30, Sat: 45, Sun: 25 },
  { hour: "2pm", Mon: 18, Tue: 20, Wed: 22, Thu: 19, Fri: 25, Sat: 40, Sun: 22 },
  { hour: "4pm", Mon: 32, Tue: 38, Wed: 35, Thu: 40, Fri: 42, Sat: 48, Sun: 18 },
  { hour: "6pm", Mon: 55, Tue: 60, Wed: 58, Thu: 62, Fri: 50, Sat: 35, Sun: 12 },
  { hour: "8pm", Mon: 45, Tue: 48, Wed: 50, Thu: 52, Fri: 35, Sat: 20, Sun: 8 },
];

const mockGymPerformance = [
  { name: "Westlands", members: 89, revenue: 445000, capacity: 150, utilization: 59 },
  { name: "CBD", members: 156, revenue: 680000, capacity: 200, utilization: 78 },
  { name: "Kilimani", members: 2, revenue: 10000, capacity: 120, utilization: 2 },
];

const mockChurnData = [
  { month: "Jul", churned: 5, new: 15 },
  { month: "Aug", churned: 8, new: 23 },
  { month: "Sep", churned: 12, new: 18 },
  { month: "Oct", churned: 6, new: 28 },
  { month: "Nov", churned: 4, new: 31 },
  { month: "Dec", churned: 7, new: 19 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("6months");

  const { data: analytics, isLoading } = useQuery({
    queryKey: ["/api/analytics"],
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-24" />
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
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track performance and insights</p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40" data-testid="select-time-range">
            <SelectValue placeholder="Time range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7days">Last 7 days</SelectItem>
            <SelectItem value="30days">Last 30 days</SelectItem>
            <SelectItem value="3months">Last 3 months</SelectItem>
            <SelectItem value="6months">Last 6 months</SelectItem>
            <SelectItem value="1year">Last year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-bold">KES 2.03M</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm text-success">+18%</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Members</p>
                <p className="text-2xl font-bold">247</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm text-success">+12%</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-lg bg-info/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Attendance</p>
                <p className="text-2xl font-bold">156/day</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUp className="h-4 w-4 text-success" />
                  <span className="text-sm text-success">+8%</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <Calendar className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Churn Rate</p>
                <p className="text-2xl font-bold">3.2%</p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingDown className="h-4 w-4 text-success" />
                  <span className="text-sm text-success">-0.5%</span>
                </div>
              </div>
              <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Revenue & Members Trend</CardTitle>
            <CardDescription>Monthly overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockRevenueData}>
                  <defs>
                    <linearGradient id="colorRevenue2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                  <YAxis 
                    yAxisId="left"
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                  />
                  <YAxis 
                    yAxisId="right"
                    orientation="right"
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
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="revenue"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorRevenue2)"
                    name="Revenue (KES)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="members"
                    stroke="hsl(var(--info))"
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--info))' }}
                    name="Members"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Membership Status</CardTitle>
            <CardDescription>Current member distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={mockMembershipData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={false}
                  >
                    {mockMembershipData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Member Growth vs Churn</CardTitle>
          <CardDescription>New members vs churned members per month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mockChurnData}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="month" tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Bar dataKey="new" fill="hsl(var(--success))" name="New Members" radius={[4, 4, 0, 0]} />
                <Bar dataKey="churned" fill="hsl(var(--destructive))" name="Churned" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gym Performance</CardTitle>
          <CardDescription>Comparison across locations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockGymPerformance.map((gym) => (
              <div
                key={gym.name}
                className="flex items-center justify-between p-4 rounded-lg bg-muted/50"
                data-testid={`gym-performance-${gym.name}`}
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{gym.name}</p>
                    <p className="text-sm text-muted-foreground">{gym.members} members</p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-right">
                    <p className="font-medium">KES {gym.revenue.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Revenue</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${
                            gym.utilization > 70 ? 'bg-success' : 
                            gym.utilization > 40 ? 'bg-warning' : 'bg-destructive'
                          }`}
                          style={{ width: `${gym.utilization}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{gym.utilization}%</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Capacity</p>
                  </div>
                  <Badge 
                    variant={
                      gym.utilization > 70 ? "default" : 
                      gym.utilization > 40 ? "secondary" : "outline"
                    }
                  >
                    {gym.utilization > 70 ? "High" : gym.utilization > 40 ? "Medium" : "Low"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
