import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Users, Calendar, DollarSign, BarChart3, Settings, CheckCircle2, Shield, Zap, Clock } from "lucide-react";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: Users,
      title: "Employee Management",
      description: "Manage employee records, profiles, and organizational structure with ease",
      color: "text-emerald-700 dark:text-emerald-400"
    },
    {
      icon: Clock,
      title: "Attendance Tracking",
      description: "Track employee attendance, check-ins, and working hours efficiently",
      color: "text-blue-700 dark:text-blue-400"
    },
    {
      icon: DollarSign,
      title: "Payroll Management",
      description: "Automated payroll processing with salary computation and slip generation",
      color: "text-amber-700 dark:text-amber-400"
    },
    {
      icon: BarChart3,
      title: "Reports & Analytics",
      description: "Comprehensive reports and insights for better decision making",
      color: "text-purple-700 dark:text-purple-400"
    },
    {
      icon: Calendar,
      title: "Leave Management",
      description: "Streamlined leave requests, approvals, and balance tracking",
      color: "text-rose-700 dark:text-rose-400"
    },
    {
      icon: Settings,
      title: "Customizable Settings",
      description: "Flexible configuration to match your organization's needs",
      color: "text-slate-700 dark:text-slate-400"
    }
  ];

  const benefits = [
    { icon: Shield, text: "Enterprise Security" },
    { icon: Zap, text: "Real-time Sync" },
    { icon: CheckCircle2, text: "99.9% Uptime" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-50 via-amber-50/30 to-slate-50 dark:from-gray-950 dark:via-slate-900 dark:to-gray-950">
      {/* Subtle decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 dark:bg-amber-900/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-slate-200/20 dark:bg-slate-800/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-stone-200 dark:border-slate-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-700 to-amber-900 dark:from-amber-600 dark:to-amber-800 flex items-center justify-center shadow-sm">
                <Building2 className="w-5 h-5 text-amber-50" />
              </div>
              <h1 className="text-2xl font-semibold text-amber-900 dark:text-amber-100">
                WorkZen
              </h1>
            </div>
            <Button 
              onClick={() => setLocation("/login")}
              className="bg-amber-800 hover:bg-amber-900 dark:bg-amber-700 dark:hover:bg-amber-800 text-amber-50"
              data-testid="button-login"
            >
              Sign In
            </Button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Badge className="bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-100 border border-amber-200 dark:border-amber-800 px-4 py-1.5">
              <Shield className="w-3.5 h-3.5 mr-1.5" />
              Enterprise HR Management
            </Badge>
            
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
              <span className="text-slate-900 dark:text-slate-100">Elevate Your</span>
              <span className="block mt-2 font-semibold text-amber-800 dark:text-amber-600">
                Human Resources
              </span>
            </h2>
            
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              A sophisticated platform that brings harmony to workforce management—streamlined, 
              efficient, and designed for modern organizations.
            </p>

            <div className="flex flex-wrap justify-center gap-6 pt-4">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 text-slate-700 dark:text-slate-300"
                  data-testid={`benefit-${index}`}
                >
                  <benefit.icon className="w-4 h-4 text-amber-700 dark:text-amber-500" />
                  <span className="text-sm font-medium">{benefit.text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-8">
              <Button 
                size="lg"
                onClick={() => setLocation("/login")}
                className="bg-amber-800 hover:bg-amber-900 dark:bg-amber-700 dark:hover:bg-amber-800 text-amber-50 shadow-lg shadow-amber-900/10 px-8"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 px-8"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-amber-800 dark:text-amber-600 uppercase tracking-wider mb-3">
              Features
            </p>
            <h3 className="text-4xl sm:text-5xl font-light text-slate-900 dark:text-slate-100 mb-4">
              Comprehensive Solutions
            </h3>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Everything you need to manage your workforce with grace and efficiency
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-8 hover-elevate border border-stone-200 dark:border-slate-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur"
                data-testid={`card-feature-${index}`}
              >
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 rounded-lg bg-stone-100 dark:bg-slate-800/50 flex items-center justify-center">
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-slate-900 dark:text-slate-100">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <Card className="p-12 border border-stone-200 dark:border-slate-800 bg-gradient-to-br from-white/80 to-stone-50/80 dark:from-gray-900/80 dark:to-slate-900/50 backdrop-blur">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                <div className="text-5xl font-light text-amber-800 dark:text-amber-600 mb-2">
                  500+
                </div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Organizations Trust Us</p>
              </div>
              <div>
                <div className="text-5xl font-light text-amber-800 dark:text-amber-600 mb-2">
                  50k+
                </div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Employees Managed</p>
              </div>
              <div>
                <div className="text-5xl font-light text-amber-800 dark:text-amber-600 mb-2">
                  99.9%
                </div>
                <p className="text-slate-600 dark:text-slate-400 font-medium">System Uptime</p>
              </div>
            </div>
          </Card>
        </section>

        {/* CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <Card className="p-16 text-center border border-amber-200 dark:border-amber-900 bg-gradient-to-br from-amber-50 to-stone-50 dark:from-amber-950/30 dark:to-slate-900/30 backdrop-blur overflow-hidden relative">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-100/20 via-transparent to-transparent dark:from-amber-900/10"></div>
            
            <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
              <h3 className="text-4xl sm:text-5xl font-light text-slate-900 dark:text-slate-100">
                Begin Your Journey
              </h3>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Join forward-thinking organizations that have transformed their HR operations 
                with WorkZen's elegant and powerful platform.
              </p>
              <Button 
                size="lg"
                onClick={() => setLocation("/login")}
                className="bg-amber-800 hover:bg-amber-900 dark:bg-amber-700 dark:hover:bg-amber-800 text-amber-50 shadow-lg px-10 py-6 text-lg mt-4"
                data-testid="button-cta-login"
              >
                <Building2 className="w-5 h-5 mr-2" />
                Sign In to Your Account
              </Button>
            </div>
          </Card>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200 dark:border-slate-800 bg-white/60 dark:bg-gray-900/60 backdrop-blur-xl mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-700 to-amber-900 dark:from-amber-600 dark:to-amber-800 flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-amber-50" />
                </div>
                <span className="font-semibold text-amber-900 dark:text-amber-100">
                  WorkZen HRMS
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                © 2025 WorkZen. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
