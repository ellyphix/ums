import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { 
  Lock, 
  Plus, 
  Search, 
  QrCode,
  Eye,
  EyeOff,
  UserPlus,
  UserMinus,
  Wrench,
  Building2
} from "lucide-react";

const mockLockers = [
  { id: "1", number: "L-001", status: "available", gym: "Westlands", section: "Men's Locker Room - Section A", member: null, pin: null },
  { id: "2", number: "L-002", status: "occupied", gym: "Westlands", section: "Men's Locker Room - Section A", member: "John Kamau", pin: "1234" },
  { id: "3", number: "L-003", status: "occupied", gym: "Westlands", section: "Men's Locker Room - Section A", member: "Peter Otieno", pin: "5678" },
  { id: "4", number: "L-004", status: "maintenance", gym: "Westlands", section: "Men's Locker Room - Section A", member: null, pin: null },
  { id: "5", number: "L-005", status: "available", gym: "Westlands", section: "Men's Locker Room - Section A", member: null, pin: null },
  { id: "6", number: "L-006", status: "occupied", gym: "Westlands", section: "Women's Locker Room - Section A", member: "Mary Wanjiku", pin: "9012" },
  { id: "7", number: "L-007", status: "available", gym: "CBD", section: "Men's Locker Room - Section A", member: null, pin: null },
  { id: "8", number: "L-008", status: "occupied", gym: "CBD", section: "Men's Locker Room - Section A", member: "David Kiprop", pin: "3456" },
  { id: "9", number: "L-009", status: "available", gym: "CBD", section: "Women's Locker Room - Section A", member: null, pin: null },
  { id: "10", number: "L-010", status: "maintenance", gym: "CBD", section: "Women's Locker Room - Section A", member: null, pin: null },
  { id: "11", number: "L-011", status: "available", gym: "Kilimani", section: "Unisex - Section A", member: null, pin: null },
  { id: "12", number: "L-012", status: "available", gym: "Kilimani", section: "Unisex - Section A", member: null, pin: null },
];

const mockGyms = [
  { id: "1", name: "Westlands" },
  { id: "2", name: "CBD" },
  { id: "3", name: "Kilimani" },
];

export default function LockersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [gymFilter, setGymFilter] = useState<string>("all");
  const [selectedLocker, setSelectedLocker] = useState<typeof mockLockers[0] | null>(null);
  const [showPin, setShowPin] = useState<Record<string, boolean>>({});
  const { toast } = useToast();

  const { data: lockers, isLoading } = useQuery({
    queryKey: ["/api/lockers"],
  });

  const displayLockers = lockers || mockLockers;
  const filteredLockers = displayLockers.filter((locker: any) => {
    const matchesSearch = 
      locker.number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (locker.member && locker.member.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus = statusFilter === "all" || locker.status === statusFilter;
    const matchesGym = gymFilter === "all" || locker.gym === gymFilter;
    return matchesSearch && matchesStatus && matchesGym;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-success/10 border-success/20 text-success";
      case "occupied":
        return "bg-primary/10 border-primary/20 text-primary";
      case "maintenance":
        return "bg-warning/10 border-warning/20 text-warning";
      default:
        return "bg-muted border-border";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "available":
        return <Badge className="bg-success text-success-foreground">Available</Badge>;
      case "occupied":
        return <Badge>Occupied</Badge>;
      case "maintenance":
        return <Badge className="bg-warning text-warning-foreground">Maintenance</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const stats = {
    total: displayLockers.length,
    available: displayLockers.filter((l: any) => l.status === "available").length,
    occupied: displayLockers.filter((l: any) => l.status === "occupied").length,
    maintenance: displayLockers.filter((l: any) => l.status === "maintenance").length,
  };

  const handleAssignLocker = async (lockerId: string) => {
    toast({ title: "Assign member", description: "Opening member selection..." });
  };

  const handleReleaseLocker = async (lockerId: string) => {
    try {
      await apiRequest("PATCH", `/api/lockers/${lockerId}/release`);
      toast({ title: "Locker released", description: "The locker is now available." });
      queryClient.invalidateQueries({ queryKey: ["/api/lockers"] });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive" 
      });
    }
  };

  const handleToggleMaintenance = async (locker: typeof mockLockers[0]) => {
    const newStatus = locker.status === "maintenance" ? "available" : "maintenance";
    try {
      await apiRequest("PATCH", `/api/lockers/${locker.id}`, { status: newStatus });
      toast({ 
        title: newStatus === "maintenance" ? "Marked for maintenance" : "Maintenance complete",
        description: `Locker ${locker.number} status updated.`
      });
      queryClient.invalidateQueries({ queryKey: ["/api/lockers"] });
    } catch (error) {
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive" 
      });
    }
  };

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
          <h1 className="text-3xl font-bold text-foreground">Lockers</h1>
          <p className="text-muted-foreground mt-1">Manage locker assignments and status</p>
        </div>
        <Button data-testid="button-add-locker">
          <Plus className="mr-2 h-4 w-4" />
          Add Locker
        </Button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{stats.total}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                <Lock className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available</p>
                <p className="text-2xl font-bold text-success">{stats.available}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Lock className="h-5 w-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Occupied</p>
                <p className="text-2xl font-bold text-primary">{stats.occupied}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Lock className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Maintenance</p>
                <p className="text-2xl font-bold text-warning">{stats.maintenance}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                <Wrench className="h-5 w-5 text-warning" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <CardTitle>Locker Grid</CardTitle>
              <CardDescription>Click on a locker to manage it</CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search lockers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                  data-testid="input-search-lockers"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40" data-testid="select-filter-status">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                </SelectContent>
              </Select>
              <Select value={gymFilter} onValueChange={setGymFilter}>
                <SelectTrigger className="w-full sm:w-40" data-testid="select-filter-gym">
                  <SelectValue placeholder="Gym" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Gyms</SelectItem>
                  {mockGyms.map((gym) => (
                    <SelectItem key={gym.id} value={gym.name}>{gym.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {filteredLockers.map((locker: any) => (
              <Dialog key={locker.id}>
                <DialogTrigger asChild>
                  <button
                    className={`relative p-4 rounded-lg border-2 transition-all hover-elevate ${getStatusColor(locker.status)}`}
                    onClick={() => setSelectedLocker(locker)}
                    data-testid={`locker-card-${locker.id}`}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <Lock className="h-8 w-8" />
                      <span className="font-mono font-bold">{locker.number}</span>
                      {locker.member && (
                        <span className="text-xs truncate max-w-full">{locker.member}</span>
                      )}
                    </div>
                    <div className="absolute top-2 right-2">
                      <div className={`w-2 h-2 rounded-full ${
                        locker.status === "available" ? "bg-success" :
                        locker.status === "occupied" ? "bg-primary" : "bg-warning"
                      }`} />
                    </div>
                  </button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Lock className="h-5 w-5" />
                      Locker {locker.number}
                    </DialogTitle>
                    <DialogDescription>{locker.section}</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Status</span>
                      {getStatusBadge(locker.status)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Gym</span>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        <span>{locker.gym}</span>
                      </div>
                    </div>
                    {locker.member && (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Assigned To</span>
                          <span className="font-medium">{locker.member}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-muted-foreground">Access PIN</span>
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold">
                              {showPin[locker.id] ? locker.pin : "••••"}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => setShowPin(prev => ({ ...prev, [locker.id]: !prev[locker.id] }))}
                              data-testid={`button-toggle-pin-${locker.id}`}
                            >
                              {showPin[locker.id] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                    <div className="pt-4 flex flex-col gap-2">
                      {locker.status === "available" && (
                        <Button onClick={() => handleAssignLocker(locker.id)} data-testid="button-assign-locker">
                          <UserPlus className="mr-2 h-4 w-4" />
                          Assign to Member
                        </Button>
                      )}
                      {locker.status === "occupied" && (
                        <Button variant="outline" onClick={() => handleReleaseLocker(locker.id)} data-testid="button-release-locker">
                          <UserMinus className="mr-2 h-4 w-4" />
                          Release Locker
                        </Button>
                      )}
                      {locker.member && (
                        <Button variant="outline" data-testid="button-show-qr">
                          <QrCode className="mr-2 h-4 w-4" />
                          Show QR Code
                        </Button>
                      )}
                      <Button
                        variant={locker.status === "maintenance" ? "default" : "outline"}
                        onClick={() => handleToggleMaintenance(locker)}
                        data-testid="button-toggle-maintenance"
                      >
                        <Wrench className="mr-2 h-4 w-4" />
                        {locker.status === "maintenance" ? "Complete Maintenance" : "Mark for Maintenance"}
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
