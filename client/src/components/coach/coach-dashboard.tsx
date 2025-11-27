import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { 
  Users, 
  Calendar, 
  ClipboardCheck, 
  TrendingUp,
  CheckCircle2,
  Clock,
  FileText,
  Plus
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/lib/auth";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
  color?: string;
}

function StatsCard({ title, value, icon: Icon, description, color = "primary" }: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className={`h-9 w-9 rounded-lg bg-${color}/10 flex items-center justify-center`}>
          <Icon className={`h-5 w-5 text-${color}`} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
        {description && (
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}

const mockClients = [
  { id: "1", name: "John Kamau", plan: "Premium", goal: "Weight Loss", lastSession: "Today", status: "active", progress: 75 },
  { id: "2", name: "Mary Wanjiku", plan: "Elite", goal: "Muscle Gain", lastSession: "Yesterday", status: "active", progress: 60 },
  { id: "3", name: "Peter Otieno", plan: "Premium", goal: "Endurance", lastSession: "2 days ago", status: "active", progress: 45 },
  { id: "4", name: "Grace Muthoni", plan: "Premium", goal: "Flexibility", lastSession: "3 days ago", status: "pending", progress: 30 },
  { id: "5", name: "David Kiprop", plan: "Elite", goal: "Strength", lastSession: "Today", status: "active", progress: 85 },
];

const todaySchedule = [
  { time: "08:00", client: "John Kamau", type: "Personal Training" },
  { time: "10:00", client: "Group Session", type: "HIIT Class" },
  { time: "14:00", client: "David Kiprop", type: "Strength Training" },
  { time: "16:00", client: "Mary Wanjiku", type: "Personal Training" },
];

export function CoachDashboard() {
  const { user } = useAuth();
  const [attendanceChecked, setAttendanceChecked] = useState<Record<string, boolean>>({});
  const [sessionNote, setSessionNote] = useState("");

  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/coach/stats"],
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
          <h1 className="text-3xl font-bold text-foreground">
            Welcome, Coach {user?.firstName}
          </h1>
          <p className="text-muted-foreground mt-1">
            Here's your schedule and client overview for today.
          </p>
        </div>
        <Button data-testid="button-add-session-note">
          <Plus className="mr-2 h-4 w-4" />
          Add Session Note
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Assigned Clients</CardTitle>
            <div className="h-9 w-9 rounded-lg bg-info/10 flex items-center justify-center">
              <Users className="h-5 w-5 text-info" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.assignedClients || 12}</div>
            <p className="text-sm text-muted-foreground mt-1">Active members</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Today's Sessions</CardTitle>
            <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center">
              <Calendar className="h-5 w-5 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.todaySessions || 4}</div>
            <p className="text-sm text-muted-foreground mt-1">Scheduled sessions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Attendance Today</CardTitle>
            <div className="h-9 w-9 rounded-lg bg-success/10 flex items-center justify-center">
              <ClipboardCheck className="h-5 w-5 text-success" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.attendanceToday || 8}</div>
            <p className="text-sm text-muted-foreground mt-1">Clients checked in</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Progress</CardTitle>
            <div className="h-9 w-9 rounded-lg bg-warning/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats?.avgProgress || 68}%</div>
            <p className="text-sm text-muted-foreground mt-1">Goal completion</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Clients</CardTitle>
            <CardDescription>Overview of your assigned clients</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockClients.map((client) => (
                <div
                  key={client.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover-elevate cursor-pointer"
                  data-testid={`client-row-${client.id}`}
                >
                  <div className="flex items-center gap-4">
                    <Avatar>
                      <AvatarFallback className="bg-primary/10 text-primary">
                        {client.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{client.name}</p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{client.plan}</span>
                        <span>•</span>
                        <span>{client.goal}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary rounded-full" 
                            style={{ width: `${client.progress}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{client.progress}%</span>
                      </div>
                      <p className="text-xs text-muted-foreground">{client.lastSession}</p>
                    </div>
                    <Badge variant={client.status === "active" ? "default" : "secondary"}>
                      {client.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Today's Schedule</CardTitle>
              <CardDescription>Upcoming sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {todaySchedule.map((session, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                    data-testid={`schedule-row-${index}`}
                  >
                    <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary font-mono text-sm font-medium">
                      {session.time}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{session.client}</p>
                      <p className="text-sm text-muted-foreground">{session.type}</p>
                    </div>
                    {index === 0 && (
                      <Badge className="bg-success text-success-foreground">Now</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Attendance</CardTitle>
              <CardDescription>Mark today's attendance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockClients.slice(0, 3).map((client) => (
                  <div
                    key={client.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex items-center gap-3">
                      <Checkbox
                        checked={attendanceChecked[client.id] || false}
                        onCheckedChange={(checked) => 
                          setAttendanceChecked(prev => ({ ...prev, [client.id]: !!checked }))
                        }
                        data-testid={`attendance-checkbox-${client.id}`}
                      />
                      <span className="font-medium">{client.name}</span>
                    </div>
                    {attendanceChecked[client.id] && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                ))}
                <Button className="w-full mt-2" data-testid="button-save-attendance">
                  Save Attendance
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Quick Session Note
          </CardTitle>
          <CardDescription>Add notes about today's sessions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea
              placeholder="Enter session notes, observations, or recommendations..."
              value={sessionNote}
              onChange={(e) => setSessionNote(e.target.value)}
              className="min-h-[100px]"
              data-testid="textarea-session-note"
            />
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSessionNote("")}>
                Clear
              </Button>
              <Button data-testid="button-save-note">
                Save Note
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
