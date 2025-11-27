import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { 
  Target, 
  Plus, 
  Trophy,
  TrendingUp,
  Pencil,
  Trash2,
  CheckCircle2
} from "lucide-react";

const goalSchema = z.object({
  name: z.string().min(2, "Goal name must be at least 2 characters"),
  target: z.number().min(1, "Target must be at least 1"),
  current: z.number().min(0, "Current value must be 0 or greater"),
  unit: z.string().min(1, "Please select a unit"),
  category: z.enum(["weight", "strength", "cardio", "flexibility", "other"]),
});

type GoalFormData = z.infer<typeof goalSchema>;

const mockGoals = [
  { id: "1", name: "Lose 5kg", target: 5, current: 3.5, unit: "kg", category: "weight", progress: 70 },
  { id: "2", name: "Bench Press 80kg", target: 80, current: 65, unit: "kg", category: "strength", progress: 81 },
  { id: "3", name: "Run 5km under 25min", target: 25, current: 28, unit: "min", category: "cardio", progress: 55 },
  { id: "4", name: "Touch Toes", target: 1, current: 0.7, unit: "flexibility", category: "flexibility", progress: 70 },
];

const categoryColors: Record<string, string> = {
  weight: "bg-primary/10 text-primary",
  strength: "bg-info/10 text-info",
  cardio: "bg-success/10 text-success",
  flexibility: "bg-warning/10 text-warning",
  other: "bg-muted text-muted-foreground",
};

export default function GoalsPage() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<GoalFormData>({
    resolver: zodResolver(goalSchema),
    defaultValues: {
      name: "",
      target: 0,
      current: 0,
      unit: "",
      category: "other",
    },
  });

  const onSubmit = async (data: GoalFormData) => {
    try {
      toast({ title: "Goal added", description: "Your new goal has been saved." });
      setIsAddOpen(false);
      form.reset();
    } catch (error) {
      toast({ 
        title: "Error", 
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive" 
      });
    }
  };

  const completedGoals = mockGoals.filter(g => g.progress >= 100).length;
  const inProgressGoals = mockGoals.filter(g => g.progress < 100).length;
  const avgProgress = Math.round(mockGoals.reduce((sum, g) => sum + g.progress, 0) / mockGoals.length);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Goals</h1>
          <p className="text-muted-foreground mt-1">Track your fitness objectives</p>
        </div>
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-goal">
              <Plus className="mr-2 h-4 w-4" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Goal</DialogTitle>
              <DialogDescription>Set a new fitness goal to track</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Goal Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Lose 5kg" data-testid="input-goal-name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Category</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-goal-category">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="weight">Weight</SelectItem>
                          <SelectItem value="strength">Strength</SelectItem>
                          <SelectItem value="cardio">Cardio</SelectItem>
                          <SelectItem value="flexibility">Flexibility</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="target"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Target</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="e.g., 5"
                            data-testid="input-goal-target"
                            {...field}
                            onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="unit"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Unit</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., kg, min" data-testid="input-goal-unit" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="current"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Progress</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="e.g., 2"
                          data-testid="input-goal-current"
                          {...field}
                          onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsAddOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" data-testid="button-save-goal">
                    Add Goal
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{mockGoals.length}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="h-5 w-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold text-success">{completedGoals}</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-success/10 flex items-center justify-center">
                <Trophy className="h-5 w-5 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Progress</p>
                <p className="text-2xl font-bold text-info">{avgProgress}%</p>
              </div>
              <div className="h-10 w-10 rounded-lg bg-info/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockGoals.map((goal) => (
          <Card key={goal.id} data-testid={`goal-card-${goal.id}`}>
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{goal.name}</CardTitle>
                    {goal.progress >= 100 && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                  </div>
                  <Badge className={categoryColors[goal.category]} variant="secondary">
                    {goal.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold">{goal.current}</p>
                    <p className="text-sm text-muted-foreground">
                      of {goal.target} {goal.unit}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-2xl font-bold ${
                      goal.progress >= 70 ? 'text-success' : 
                      goal.progress >= 40 ? 'text-warning' : 'text-muted-foreground'
                    }`}>
                      {goal.progress}%
                    </p>
                    <p className="text-sm text-muted-foreground">complete</p>
                  </div>
                </div>
                <Progress 
                  value={goal.progress} 
                  className={`h-3 ${
                    goal.progress >= 100 ? '[&>div]:bg-success' : ''
                  }`}
                />
                {goal.progress >= 70 && goal.progress < 100 && (
                  <p className="text-sm text-success flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    Almost there! Keep going!
                  </p>
                )}
                {goal.progress >= 100 && (
                  <p className="text-sm text-success flex items-center gap-1">
                    <Trophy className="h-4 w-4" />
                    Goal achieved! Congratulations!
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
