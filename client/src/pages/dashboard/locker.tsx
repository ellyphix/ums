import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Lock, 
  Eye, 
  EyeOff, 
  QrCode,
  MapPin,
  Clock
} from "lucide-react";

const mockLocker = {
  number: "L-042",
  pin: "4829",
  status: "assigned",
  location: "Men's Locker Room - Section B",
  gym: "Nexus Gym - Westlands",
  assignedAt: "2024-01-15",
};

export default function LockerPage() {
  const [showPin, setShowPin] = useState(false);
  const [isQrOpen, setIsQrOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Locker</h1>
        <p className="text-muted-foreground mt-1">View your assigned locker details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-info/10 rounded-full -mr-24 -mt-24" />
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Locker Details</CardTitle>
              <Badge variant="outline" className="border-info text-info">
                {mockLocker.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-2xl bg-info/10 flex items-center justify-center">
                <Lock className="h-12 w-12 text-info" />
              </div>
              <div>
                <p className="text-4xl font-bold font-mono">{mockLocker.number}</p>
                <p className="text-muted-foreground">{mockLocker.location}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Gym Location</p>
                  <p className="font-medium">{mockLocker.gym}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                <Clock className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Assigned Since</p>
                  <p className="font-medium">{new Date(mockLocker.assignedAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Access Credentials</CardTitle>
            <CardDescription>Use these to access your locker</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="p-6 rounded-xl bg-gradient-to-br from-info/20 to-info/5 border border-info/20">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-medium text-info">Access PIN</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPin(!showPin)}
                  data-testid="button-toggle-pin"
                >
                  {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span className="ml-2">{showPin ? "Hide" : "Show"}</span>
                </Button>
              </div>
              <p className="text-5xl font-bold font-mono tracking-[0.5em] text-center">
                {showPin ? mockLocker.pin : "••••"}
              </p>
              <p className="text-sm text-center text-muted-foreground mt-4">
                Enter this PIN on the locker keypad
              </p>
            </div>

            <Dialog open={isQrOpen} onOpenChange={setIsQrOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="w-full" size="lg" data-testid="button-show-qr">
                  <QrCode className="mr-2 h-5 w-5" />
                  Show QR Code
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-sm">
                <DialogHeader>
                  <DialogTitle className="text-center">Locker QR Code</DialogTitle>
                </DialogHeader>
                <div className="flex flex-col items-center py-6">
                  <div className="w-48 h-48 bg-white p-4 rounded-xl shadow-lg">
                    <div className="w-full h-full bg-foreground/10 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <QrCode className="h-20 w-20 mx-auto text-foreground/30" />
                        <p className="text-xs text-muted-foreground mt-2">QR Code</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-center text-sm text-muted-foreground mt-4">
                    Scan this QR code at the locker to unlock
                  </p>
                  <div className="mt-4 text-center">
                    <p className="font-mono font-bold text-lg">{mockLocker.number}</p>
                    <p className="text-sm text-muted-foreground">{mockLocker.location}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            <div className="p-4 rounded-lg bg-warning/10 border border-warning/20">
              <p className="text-sm text-warning font-medium">Security Tip</p>
              <p className="text-sm text-muted-foreground mt-1">
                Never share your PIN or QR code with others. Report any issues to the front desk immediately.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
