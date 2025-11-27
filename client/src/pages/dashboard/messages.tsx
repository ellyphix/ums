import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  MessageSquare, 
  Send, 
  Mail, 
  Phone, 
  Users,
  Clock,
  CheckCircle2,
  AlertCircle,
  Plus
} from "lucide-react";

const messageSchema = z.object({
  channel: z.enum(["sms", "email", "whatsapp"]),
  recipientType: z.enum(["all", "gym", "plan", "status"]),
  recipientFilter: z.string().optional(),
  subject: z.string().optional(),
  content: z.string().min(10, "Message must be at least 10 characters"),
});

type MessageFormData = z.infer<typeof messageSchema>;

const mockMessageHistory = [
  { id: "1", date: "2024-12-10 14:30", channel: "SMS", recipients: "All Members", subject: null, content: "Reminder: The gym will be closed on Dec 25th for Christmas...", status: "sent", count: 247 },
  { id: "2", date: "2024-12-09 10:00", channel: "Email", recipients: "Expiring Soon", subject: "Renew Your Membership", content: "Your membership is expiring soon. Renew now to...", status: "sent", count: 23 },
  { id: "3", date: "2024-12-08 16:45", channel: "WhatsApp", recipients: "Westlands Gym", subject: null, content: "New equipment has arrived at Westlands! Come check...", status: "sent", count: 89 },
  { id: "4", date: "2024-12-07 09:00", channel: "Email", recipients: "Premium Plan", subject: "Exclusive Premium Event", content: "You're invited to an exclusive training session...", status: "failed", count: 0 },
  { id: "5", date: "2024-12-06 11:30", channel: "SMS", recipients: "All Coaches", subject: null, content: "Team meeting tomorrow at 8am. Please confirm...", status: "sent", count: 8 },
];

export default function MessagesPage() {
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const { toast } = useToast();

  const form = useForm<MessageFormData>({
    resolver: zodResolver(messageSchema),
    defaultValues: {
      channel: "sms",
      recipientType: "all",
      recipientFilter: "",
      subject: "",
      content: "",
    },
  });

  const watchChannel = form.watch("channel");
  const watchRecipientType = form.watch("recipientType");

  const onSubmit = async (data: MessageFormData) => {
    try {
      toast({ 
        title: "Message sent", 
        description: `Your ${data.channel.toUpperCase()} message has been queued for delivery.` 
      });
      setIsComposeOpen(false);
      form.reset();
    } catch (error) {
      toast({ 
        title: "Error", 
        description: "Failed to send message. Please try again.",
        variant: "destructive" 
      });
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel.toLowerCase()) {
      case "sms":
        return <Phone className="h-4 w-4" />;
      case "email":
        return <Mail className="h-4 w-4" />;
      case "whatsapp":
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <MessageSquare className="h-4 w-4" />;
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === "sent") {
      return (
        <Badge className="bg-success text-success-foreground">
          <CheckCircle2 className="mr-1 h-3 w-3" />
          Sent
        </Badge>
      );
    }
    return (
      <Badge variant="destructive">
        <AlertCircle className="mr-1 h-3 w-3" />
        Failed
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground mt-1">Send mass communications to members</p>
        </div>
        <Dialog open={isComposeOpen} onOpenChange={setIsComposeOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-compose-message">
              <Plus className="mr-2 h-4 w-4" />
              Compose Message
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>New Message</DialogTitle>
              <DialogDescription>Send a message to your members</DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="channel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Channel</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex gap-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="sms" id="sms" />
                            <Label htmlFor="sms" className="flex items-center gap-1 cursor-pointer">
                              <Phone className="h-4 w-4" /> SMS
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="email" id="email" />
                            <Label htmlFor="email" className="flex items-center gap-1 cursor-pointer">
                              <Mail className="h-4 w-4" /> Email
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="whatsapp" id="whatsapp" />
                            <Label htmlFor="whatsapp" className="flex items-center gap-1 cursor-pointer">
                              <MessageSquare className="h-4 w-4" /> WhatsApp
                            </Label>
                          </div>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="recipientType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Recipients</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger data-testid="select-recipient-type">
                            <SelectValue placeholder="Select recipients" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="all">All Members</SelectItem>
                          <SelectItem value="gym">By Gym Location</SelectItem>
                          <SelectItem value="plan">By Membership Plan</SelectItem>
                          <SelectItem value="status">By Status (Expiring, Expired)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {watchRecipientType !== "all" && (
                  <FormField
                    control={form.control}
                    name="recipientFilter"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          {watchRecipientType === "gym" && "Select Gym"}
                          {watchRecipientType === "plan" && "Select Plan"}
                          {watchRecipientType === "status" && "Select Status"}
                        </FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-recipient-filter">
                              <SelectValue placeholder="Select..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {watchRecipientType === "gym" && (
                              <>
                                <SelectItem value="westlands">Westlands</SelectItem>
                                <SelectItem value="cbd">CBD</SelectItem>
                                <SelectItem value="kilimani">Kilimani</SelectItem>
                              </>
                            )}
                            {watchRecipientType === "plan" && (
                              <>
                                <SelectItem value="basic">Basic</SelectItem>
                                <SelectItem value="premium">Premium</SelectItem>
                                <SelectItem value="elite">Elite</SelectItem>
                              </>
                            )}
                            {watchRecipientType === "status" && (
                              <>
                                <SelectItem value="expiring">Expiring Soon</SelectItem>
                                <SelectItem value="expired">Expired</SelectItem>
                              </>
                            )}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {watchChannel === "email" && (
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                          <Input placeholder="Email subject" data-testid="input-message-subject" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Type your message here..." 
                          className="min-h-[120px]"
                          data-testid="input-message-content"
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex justify-end gap-3 pt-4">
                  <Button type="button" variant="outline" onClick={() => setIsComposeOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" data-testid="button-send-message">
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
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
                <p className="text-sm text-muted-foreground">SMS Sent</p>
                <p className="text-2xl font-bold">1,247</p>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Phone className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Emails Sent</p>
                <p className="text-2xl font-bold">856</p>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-info/10 flex items-center justify-center">
                <Mail className="h-6 w-6 text-info" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">WhatsApp Sent</p>
                <p className="text-2xl font-bold">423</p>
                <p className="text-xs text-muted-foreground mt-1">This month</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-success" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Message History</CardTitle>
          <CardDescription>Recent communications sent to members</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockMessageHistory.map((message) => (
              <div
                key={message.id}
                className="flex items-start justify-between p-4 rounded-lg bg-muted/50"
                data-testid={`message-row-${message.id}`}
              >
                <div className="flex items-start gap-4">
                  <div className="h-10 w-10 rounded-lg bg-card flex items-center justify-center border">
                    {getChannelIcon(message.channel)}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{message.channel}</Badge>
                      <span className="text-sm text-muted-foreground">to</span>
                      <span className="font-medium">{message.recipients}</span>
                    </div>
                    {message.subject && (
                      <p className="font-medium">{message.subject}</p>
                    )}
                    <p className="text-sm text-muted-foreground line-clamp-1">{message.content}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {message.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {message.count} recipients
                      </span>
                    </div>
                  </div>
                </div>
                {getStatusBadge(message.status)}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
