import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  CreditCard, 
  Calendar, 
  Building2, 
  User,
  CheckCircle2,
  ChevronRight,
  Clock,
  ArrowRight
} from "lucide-react";

const mockMembership = {
  plan: "Premium",
  status: "active",
  startDate: "2024-01-15",
  endDate: "2025-01-15",
  daysRemaining: 45,
  totalDays: 365,
  gym: "Nexus Gym - Westlands",
  coach: "Coach Michael",
  price: 5000,
};

const mockPlans = [
  {
    id: "basic",
    name: "Basic",
    price: 2500,
    period: "month",
    features: ["Access to gym equipment", "Locker access", "Basic support"],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    price: 5000,
    period: "month",
    features: ["All Basic features", "Personal coach assignment", "Group classes", "Progress tracking", "Priority support"],
    popular: true,
  },
  {
    id: "elite",
    name: "Elite",
    price: 10000,
    period: "month",
    features: ["All Premium features", "1-on-1 coaching sessions", "Nutrition planning", "24/7 gym access", "VIP locker"],
    popular: false,
  },
];

export default function MembershipPage() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [isUpgradeOpen, setIsUpgradeOpen] = useState(false);
  const { toast } = useToast();

  const { data: membership } = useQuery({
    queryKey: ["/api/client/membership"],
  });

  const currentMembership = membership || mockMembership;
  const progressPercent = ((currentMembership.totalDays - currentMembership.daysRemaining) / currentMembership.totalDays) * 100;

  const getStatusBadge = () => {
    switch (currentMembership.status) {
      case "active":
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case "expiring":
        return <Badge className="bg-warning text-warning-foreground">Expiring Soon</Badge>;
      case "expired":
        return <Badge variant="destructive">Expired</Badge>;
      default:
        return <Badge variant="secondary">{currentMembership.status}</Badge>;
    }
  };

  const handlePayNow = () => {
    toast({ 
      title: "Redirecting to payment", 
      description: "You will be redirected to Flutterwave checkout..." 
    });
  };

  const handleUpgrade = () => {
    if (!selectedPlan) {
      toast({ title: "Select a plan", description: "Please select a plan to upgrade to.", variant: "destructive" });
      return;
    }
    toast({ 
      title: "Upgrading membership", 
      description: `Upgrading to ${selectedPlan} plan...` 
    });
    setIsUpgradeOpen(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Membership</h1>
        <p className="text-muted-foreground mt-1">View and manage your membership</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between gap-4">
            <div>
              <CardTitle className="text-2xl">{currentMembership.plan} Plan</CardTitle>
              <CardDescription>Your current membership details</CardDescription>
            </div>
            {getStatusBadge()}
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Gym Location</p>
                    <p className="font-medium">{currentMembership.gym}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center">
                    <User className="h-5 w-5 text-info" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Assigned Coach</p>
                    <p className="font-medium">{currentMembership.coach || "Not assigned"}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                    <Calendar className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Start Date</p>
                    <p className="font-medium">{new Date(currentMembership.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <div className="h-10 w-10 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Clock className="h-5 w-5 text-warning" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">End Date</p>
                    <p className="font-medium">{new Date(currentMembership.endDate).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Membership Duration</span>
                <span className="font-medium">{currentMembership.daysRemaining} days remaining</span>
              </div>
              <Progress value={progressPercent} className="h-3" />
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button onClick={handlePayNow} className="flex-1" data-testid="button-renew-membership">
                <CreditCard className="mr-2 h-4 w-4" />
                Renew Membership
              </Button>
              <Dialog open={isUpgradeOpen} onOpenChange={setIsUpgradeOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1" data-testid="button-upgrade-plan">
                    Upgrade Plan
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Upgrade Your Plan</DialogTitle>
                    <DialogDescription>Choose a plan that fits your fitness goals</DialogDescription>
                  </DialogHeader>
                  <RadioGroup value={selectedPlan || ""} onValueChange={setSelectedPlan}>
                    <div className="grid gap-4">
                      {mockPlans.map((plan) => (
                        <div
                          key={plan.id}
                          className={`relative flex items-start gap-4 p-4 rounded-lg border cursor-pointer transition-all ${
                            selectedPlan === plan.id ? 'border-primary bg-primary/5' : 'hover:bg-muted/50'
                          } ${plan.name === currentMembership.plan ? 'opacity-50' : ''}`}
                        >
                          <RadioGroupItem 
                            value={plan.id} 
                            id={plan.id} 
                            disabled={plan.name === currentMembership.plan}
                          />
                          <Label htmlFor={plan.id} className="flex-1 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold text-lg">{plan.name}</span>
                                {plan.popular && (
                                  <Badge className="text-xs">Popular</Badge>
                                )}
                                {plan.name === currentMembership.plan && (
                                  <Badge variant="outline" className="text-xs">Current</Badge>
                                )}
                              </div>
                              <span className="font-bold text-xl">
                                KES {plan.price.toLocaleString()}
                                <span className="text-sm font-normal text-muted-foreground">/{plan.period}</span>
                              </span>
                            </div>
                            <ul className="mt-2 space-y-1">
                              {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <CheckCircle2 className="h-4 w-4 text-success" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </Label>
                        </div>
                      ))}
                    </div>
                  </RadioGroup>
                  <div className="flex justify-end gap-3 mt-4">
                    <Button variant="outline" onClick={() => setIsUpgradeOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleUpgrade} disabled={!selectedPlan} data-testid="button-confirm-upgrade">
                      Upgrade Now
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Plan Features</CardTitle>
            <CardDescription>{currentMembership.plan} plan benefits</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {mockPlans.find(p => p.name === currentMembership.plan)?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                  </div>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
