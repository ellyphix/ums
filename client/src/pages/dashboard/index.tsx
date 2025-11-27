import { useAuth } from "@/lib/auth";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { CoachDashboard } from "@/components/coach/coach-dashboard";
import { ClientDashboard } from "@/components/client/client-dashboard";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();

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

  switch (user?.role) {
    case "admin":
    case "manager":
    case "staff":
      return <AdminDashboard />;
    case "coach":
      return <CoachDashboard />;
    case "client":
    default:
      return <ClientDashboard />;
  }
}
