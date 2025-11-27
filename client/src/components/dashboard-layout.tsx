import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  Dumbbell,
  LayoutDashboard,
  Users,
  Building2,
  ClipboardList,
  Lock,
  CreditCard,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
  User,
  Calendar,
  FileText,
  Target,
  ChevronUp,
  Bell,
} from "lucide-react";
import type { ReactNode } from "react";

interface DashboardLayoutProps {
  children: ReactNode;
}

const adminMenuItems = [
  { icon: LayoutDashboard, title: "Dashboard", url: "/dashboard" },
  { icon: Building2, title: "Gyms", url: "/dashboard/gyms" },
  { icon: Users, title: "Members", url: "/dashboard/members" },
  { icon: ClipboardList, title: "Coaches", url: "/dashboard/coaches" },
  { icon: Lock, title: "Lockers", url: "/dashboard/lockers" },
  { icon: CreditCard, title: "Payments", url: "/dashboard/payments" },
  { icon: MessageSquare, title: "Messages", url: "/dashboard/messages" },
  { icon: BarChart3, title: "Analytics", url: "/dashboard/analytics" },
  { icon: Settings, title: "Settings", url: "/dashboard/settings" },
];

const coachMenuItems = [
  { icon: LayoutDashboard, title: "Dashboard", url: "/dashboard" },
  { icon: Users, title: "My Clients", url: "/dashboard/clients" },
  { icon: Calendar, title: "Attendance", url: "/dashboard/attendance" },
  { icon: FileText, title: "Session Notes", url: "/dashboard/notes" },
  { icon: Settings, title: "Settings", url: "/dashboard/settings" },
];

const clientMenuItems = [
  { icon: LayoutDashboard, title: "Dashboard", url: "/dashboard" },
  { icon: User, title: "Profile", url: "/dashboard/profile" },
  { icon: CreditCard, title: "Membership", url: "/dashboard/membership" },
  { icon: Lock, title: "My Locker", url: "/dashboard/locker" },
  { icon: FileText, title: "Invoices", url: "/dashboard/invoices" },
  { icon: Target, title: "Goals", url: "/dashboard/goals" },
  { icon: Settings, title: "Settings", url: "/dashboard/settings" },
];

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const [location] = useLocation();

  const getMenuItems = () => {
    switch (user?.role) {
      case "admin":
      case "manager":
      case "staff":
        return adminMenuItems;
      case "coach":
        return coachMenuItems;
      case "client":
      default:
        return clientMenuItems;
    }
  };

  const menuItems = getMenuItems();

  const getRoleBadgeVariant = () => {
    switch (user?.role) {
      case "admin":
        return "default";
      case "coach":
        return "secondary";
      default:
        return "outline";
    }
  };

  const getInitials = () => {
    if (!user) return "U";
    return `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();
  };

  const handleLogout = async () => {
    await logout();
    window.location.href = "/";
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3.5rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full overflow-hidden">
        <Sidebar collapsible="icon">
          <SidebarHeader className="border-b border-sidebar-border">
            <Link href="/dashboard" className="flex items-center gap-3 px-2 py-3">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center flex-shrink-0">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                Nexus Gym
              </span>
            </Link>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.url}
                        tooltip={item.title}
                      >
                        <Link href={item.url} data-testid={`link-nav-${item.title.toLowerCase().replace(/\s+/g, '-')}`}>
                          <item.icon className="w-5 h-5" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-sidebar-border">
            <SidebarMenu>
              <SidebarMenuItem>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <SidebarMenuButton
                      size="lg"
                      className="data-[state=open]:bg-sidebar-accent"
                      data-testid="button-user-menu"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.avatarUrl || undefined} />
                        <AvatarFallback className="bg-primary text-primary-foreground text-sm">
                          {getInitials()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col gap-0.5 leading-none group-data-[collapsible=icon]:hidden">
                        <span className="font-medium text-sm">
                          {user?.firstName} {user?.lastName}
                        </span>
                        <span className="text-xs text-sidebar-foreground/70 capitalize">
                          {user?.role}
                        </span>
                      </div>
                      <ChevronUp className="ml-auto h-4 w-4 group-data-[collapsible=icon]:hidden" />
                    </SidebarMenuButton>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-56"
                    side="top"
                    align="start"
                  >
                    <DropdownMenuLabel className="flex items-center gap-2">
                      <span>My Account</span>
                      <Badge variant={getRoleBadgeVariant()} className="capitalize text-xs">
                        {user?.role}
                      </Badge>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive cursor-pointer"
                      data-testid="button-logout"
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between h-14 px-4 border-b border-border bg-background">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" data-testid="button-notifications">
                <Bell className="h-5 w-5" />
              </Button>
              <ThemeToggle />
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleLogout}
                data-testid="button-logout-header"
                className="ml-2"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-auto bg-background p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
