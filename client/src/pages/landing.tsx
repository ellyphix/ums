import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import { 
  Dumbbell, 
  Users, 
  ClipboardList, 
  Shield, 
  Calendar, 
  CreditCard, 
  Lock, 
  BarChart3,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  ArrowRight
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">Nexus Gym</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
              <a href="#plans" className="text-muted-foreground hover:text-foreground transition-colors">Plans</a>
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">About</a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a>
            </div>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/login">
                <Button variant="ghost" data-testid="button-login-nav">Log In</Button>
              </Link>
              <Link href="/signup">
                <Button data-testid="button-signup-nav">Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-foreground/95 via-foreground/85 to-primary/60" />
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Transform Your Gym <br className="hidden sm:block" />
              <span className="text-primary">Management Experience</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8">
              Nexus Gym is a comprehensive platform designed for admins, coaches, and clients. 
              Streamline operations, track progress, and grow your fitness business.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="text-lg px-8" data-testid="button-get-started-hero">
                  Get Started Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <a href="#features">
                <Button size="lg" variant="outline" className="text-lg px-8 bg-white/10 border-white/20 text-white hover:bg-white/20" data-testid="button-learn-more">
                  Learn More
                </Button>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Link href="/login?role=admin">
              <Card className="group bg-white/10 backdrop-blur-sm border-white/20 hover-elevate cursor-pointer transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                    <Shield className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-2xl text-white">Admin Portal</CardTitle>
                  <CardDescription className="text-white/70">
                    Full control over gyms, members, and operations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      Manage multiple gym locations
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      Member & coach management
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-primary" />
                      Revenue analytics & reports
                    </li>
                  </ul>
                  <div className="mt-6 flex items-center gap-2 text-primary font-medium">
                    Access Portal <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/login?role=coach">
              <Card className="group bg-white/10 backdrop-blur-sm border-white/20 hover-elevate cursor-pointer transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 rounded-lg bg-info/20 flex items-center justify-center mb-4 group-hover:bg-info/30 transition-colors">
                    <ClipboardList className="w-7 h-7 text-info" />
                  </div>
                  <CardTitle className="text-2xl text-white">Coach Portal</CardTitle>
                  <CardDescription className="text-white/70">
                    Train, track, and support your clients
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-info" />
                      View assigned clients
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-info" />
                      Mark attendance
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-info" />
                      Add session notes
                    </li>
                  </ul>
                  <div className="mt-6 flex items-center gap-2 text-info font-medium">
                    Access Portal <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/login?role=client">
              <Card className="group bg-white/10 backdrop-blur-sm border-white/20 hover-elevate cursor-pointer transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="w-14 h-14 rounded-lg bg-success/20 flex items-center justify-center mb-4 group-hover:bg-success/30 transition-colors">
                    <Users className="w-7 h-7 text-success" />
                  </div>
                  <CardTitle className="text-2xl text-white">Client Portal</CardTitle>
                  <CardDescription className="text-white/70">
                    Your fitness journey starts here
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-success" />
                      View membership status
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-success" />
                      Access locker info
                    </li>
                    <li className="flex items-center gap-2">
                      <ChevronRight className="w-4 h-4 text-success" />
                      Track goals & progress
                    </li>
                  </ul>
                  <div className="mt-6 flex items-center gap-2 text-success font-medium">
                    Access Portal <ArrowRight className="w-4 h-4" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Everything You Need to Run Your Gym
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to streamline every aspect of gym management
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Member Management",
                description: "Complete CRUD operations with filters, CSV import/export, and coach assignment",
              },
              {
                icon: Calendar,
                title: "Attendance Tracking",
                description: "Real-time check-in/out, heatmaps, and attendance analytics",
              },
              {
                icon: CreditCard,
                title: "Payment Processing",
                description: "Flutterwave integration with M-Pesa & card support, invoices, and refunds",
              },
              {
                icon: Lock,
                title: "Locker Management",
                description: "Assign lockers, generate PIN/QR codes, and track availability",
              },
              {
                icon: BarChart3,
                title: "Analytics Dashboard",
                description: "Revenue charts, membership status, churn rates, and capacity usage",
              },
              {
                icon: Mail,
                title: "Messaging System",
                description: "SMS, WhatsApp, and email campaigns to member segments",
              },
            ].map((feature, index) => (
              <Card key={index} className="hover-elevate">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="plans" className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Membership Plans
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Flexible plans to fit your fitness goals and budget
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Basic",
                price: "2,500",
                period: "month",
                features: ["Access to gym equipment", "Locker access", "Basic support"],
                popular: false,
              },
              {
                name: "Premium",
                price: "5,000",
                period: "month",
                features: ["All Basic features", "Personal coach assignment", "Group classes", "Progress tracking", "Priority support"],
                popular: true,
              },
              {
                name: "Elite",
                price: "10,000",
                period: "month",
                features: ["All Premium features", "1-on-1 coaching sessions", "Nutrition planning", "24/7 gym access", "VIP locker"],
                popular: false,
              },
            ].map((plan, index) => (
              <Card 
                key={index} 
                className={`relative ${plan.popular ? 'border-primary border-2' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground text-sm font-medium px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="pt-8">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">KES {plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/signup">
                    <Button 
                      className="w-full" 
                      variant={plan.popular ? "default" : "outline"}
                      data-testid={`button-choose-${plan.name.toLowerCase()}`}
                    >
                      Choose {plan.name}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
                About Nexus Gym
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Nexus Gym was founded with a simple mission: to make gym management effortless 
                while creating the best experience for members and coaches alike.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Our platform combines powerful admin tools with intuitive client and coach portals, 
                ensuring everyone stays connected and motivated on their fitness journey.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-card rounded-lg">
                  <div className="text-3xl font-bold text-primary">50+</div>
                  <div className="text-muted-foreground">Gym Partners</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg">
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-muted-foreground">Active Members</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg">
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-muted-foreground">Coaches</div>
                </div>
                <div className="text-center p-4 bg-card rounded-lg">
                  <div className="text-3xl font-bold text-primary">98%</div>
                  <div className="text-muted-foreground">Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center">
                <Dumbbell className="w-32 h-32 text-primary/50" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-muted-foreground">+254 700 000 000</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-muted-foreground">info@nexusgym.com</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-8">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Location</h3>
                <p className="text-muted-foreground">Nairobi, Kenya</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Nexus Gym</span>
            </div>
            <div className="flex items-center gap-8 text-background/70">
              <a href="#features" className="hover:text-background transition-colors">Features</a>
              <a href="#plans" className="hover:text-background transition-colors">Plans</a>
              <a href="#about" className="hover:text-background transition-colors">About</a>
              <a href="#contact" className="hover:text-background transition-colors">Contact</a>
            </div>
            <p className="text-background/50 text-sm">
              © 2024 Nexus Gym. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
