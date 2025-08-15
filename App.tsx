import { useState, useEffect } from "react";
import { Button } from "./components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./components/ui/card";
import { Progress } from "./components/ui/progress";
import { Badge } from "./components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { toast } from "sonner@2.0.3";
import { Toaster } from "./components/ui/sonner";
import {
  Shield,
  Store,
  Users,
  Building,
  Search,
  Cpu,
  Target,
  TrendingUp,
  CheckCircle,
  Home,
  Info,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { WhyThisMattersPage } from "./components/WhyThisMattersPage";
import {
  projectId,
  publicAnonKey,
} from "./utils/supabase/info";

// ============================================================================
// PROGRESS VISIBILITY TOGGLE
// ============================================================================
// Set this to `true` to show signup numbers and progress bars
// Set this to `false` to hide signup numbers and progress bars
//
// When hidden, industry cards will only show:
// - Industry name and description
// - "Support This Industry" button
//
// When shown, industry cards will also display:
// - "Progress to 1M signups" section
// - Current signup count badge (e.g., "247,893 / 1M")
// - Progress bar visualization
// - Percentage complete (e.g., "24.8% complete")
// ============================================================================
const SHOW_PROGRESS_NUMBERS = false;

interface Industry {
  id: string;
  name: string;
  description: string;
  icon: any;
  signups: number;
  goal: number;
  color: string;
}

const industriesConfig = [
  {
    id: "health-insurance",
    name: "Health Insurance",
    description:
      "Breaking the stranglehold of major health insurers",
    icon: Shield,
    color: "bg-blue-500",
  },
  {
    id: "ecommerce",
    name: "eCommerce",
    description:
      "Supporting alternatives to dominant marketplaces",
    icon: Store,
    color: "bg-green-500",
  },
  {
    id: "social-media",
    name: "Social Media",
    description:
      "Fostering diverse social networking platforms",
    icon: Users,
    color: "bg-purple-500",
  },
  {
    id: "cities",
    name: "Smart Cities",
    description: "Democratizing urban technology solutions",
    icon: Building,
    color: "bg-orange-500",
  },
  {
    id: "search-engines",
    name: "Search Engines",
    description: "Promoting search diversity and privacy",
    icon: Search,
    color: "bg-red-500",
  },
  {
    id: "computer-hardware",
    name: "Computer Hardware",
    description: "Supporting innovative hardware manufacturers",
    icon: Cpu,
    color: "bg-indigo-500",
  },
];

// Fallback data with some sample signups
const getFallbackIndustries = (): Industry[] => {
  return industriesConfig.map((config) => ({
    ...config,
    signups: Math.floor(Math.random() * 100000) + 50000, // Random signups between 50k-150k
    goal: 1000000,
  }));
};

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [email, setEmail] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [
    isIndustrySpecificSignup,
    setIsIndustrySpecificSignup,
  ] = useState(false);
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [backendAvailable, setBackendAvailable] =
    useState(true);

  // Fetch industry data on component mount
  useEffect(() => {
    fetchIndustryData();
  }, []);

  const fetchIndustryData = async () => {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(
        () => controller.abort(),
        10000,
      ); // 10 second timeout

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-fd345a44/industries`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${publicAnonKey}`,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
        },
      );

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(
          `HTTP ${response.status}: ${response.statusText}`,
        );
      }

      const data = await response.json();

      // Merge with config data
      const mergedIndustries = industriesConfig.map(
        (config) => {
          const backendData = data.industries?.find(
            (ind: any) => ind.id === config.id,
          );
          return {
            ...config,
            signups: backendData?.signups || 0,
            goal: 1000000,
          };
        },
      );

      setIndustries(mergedIndustries);
      setBackendAvailable(true);
    } catch (error) {
      console.error("Backend connection failed:", error);

      setBackendAvailable(false);
      setIndustries(getFallbackIndustries());
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    if (!email.includes("@") || email.length < 5) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (!isIndustrySpecificSignup && !selectedIndustry) {
      toast.error("Please select an industry");
      return;
    }

    setSubmitting(true);

    try {
      const signupIndustry = isIndustrySpecificSignup
        ? selectedIndustry
        : selectedIndustry;

      if (!backendAvailable) {
        // Simulate successful signup when backend is unavailable
        await new Promise((resolve) =>
          setTimeout(resolve, 1000),
        );

        const industryName = industries.find(
          (ind) => ind.id === signupIndustry,
        )?.name;
        toast.success(
          `Thank you for supporting ${industryName}! We'll contact you when we reach 1M signups.`,
        );

        // Update local counter for demo
        setIndustries((prev) =>
          prev.map((ind) =>
            ind.id === signupIndustry
              ? { ...ind, signups: ind.signups + 1 }
              : ind,
          ),
        );
      } else {
        const controller = new AbortController();
        const timeoutId = setTimeout(
          () => controller.abort(),
          15000,
        ); // 15 second timeout

        const response = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-fd345a44/signup`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${publicAnonKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              email,
              industry: signupIndustry,
            }),
            signal: controller.signal,
          },
        );

        clearTimeout(timeoutId);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.error || "Failed to process signup",
          );
        }

        toast.success(result.message);

        // Refresh industry data to show updated counts
        await fetchIndustryData();
      }

      // Reset form and close dialog
      setIsDialogOpen(false);
      setEmail("");
      setSelectedIndustry("");
      setIsIndustrySpecificSignup(false);
    } catch (error) {
      console.error("Signup error:", error);

      // If backend fails, fallback to demo mode
      if (
        error instanceof Error &&
        (error.name === "AbortError" ||
          error.message.includes("fetch"))
      ) {
        setBackendAvailable(false);

        const industryName = industries.find(
          (ind) =>
            ind.id ===
            (isIndustrySpecificSignup
              ? selectedIndustry
              : selectedIndustry),
        )?.name;
        toast.success(
          `Thank you for supporting ${industryName}! We'll contact you when we reach 1M signups.`,
        );

        // Update local counter for demo
        setIndustries((prev) =>
          prev.map((ind) =>
            ind.id ===
            (isIndustrySpecificSignup
              ? selectedIndustry
              : selectedIndustry)
              ? { ...ind, signups: ind.signups + 1 }
              : ind,
          ),
        );

        // Reset form and close dialog
        setIsDialogOpen(false);
        setEmail("");
        setSelectedIndustry("");
        setIsIndustrySpecificSignup(false);
      } else {
        toast.error(
          error instanceof Error
            ? error.message
            : "Failed to process signup. Please try again.",
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const openDialog = (industryId?: string) => {
    if (industryId) {
      setSelectedIndustry(industryId);
      setIsIndustrySpecificSignup(true);
    } else {
      setIsIndustrySpecificSignup(false);
    }
    setIsDialogOpen(true);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat().format(num);
  };

  const getProgressPercentage = (
    signups: number,
    goal: number,
  ) => {
    return (signups / goal) * 100;
  };

  const getSelectedIndustryName = () => {
    return industries.find((ind) => ind.id === selectedIndustry)
      ?.name;
  };

  if (currentPage === "why-this-matters") {
    return (
      <WhyThisMattersPage
        onNavigateHome={() => setCurrentPage("home")}
      />
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">
            Loading industry data...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />

      {/* Backend Status Banner */}
      {!backendAvailable && (
        <div className="bg-blue-50 border-b border-blue-200 px-4 py-2 text-center">
          <div className="flex items-center justify-center gap-2 text-sm text-blue-800">
            <AlertCircle className="w-4 h-4" />
            <span>
              Running in demo mode - signups are simulated
              locally
            </span>
            <Button
              variant="ghost"
              size="sm"
              onClick={fetchIndustryData}
              className="ml-2 text-blue-800 hover:text-blue-900 hover:bg-blue-100"
            >
              Try Reconnecting
            </Button>
          </div>
        </div>
      )}

      {/* Signup Dialog */}
      {isDialogOpen && (
        <Dialog
          open={isDialogOpen}
          onOpenChange={setIsDialogOpen}
        >
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {isIndustrySpecificSignup
                  ? `Support ${getSelectedIndustryName()}`
                  : "Join the Fight Against Monopolies"}
              </DialogTitle>
              <DialogDescription>
                {isIndustrySpecificSignup
                  ? `Enter your email to show support for competition in ${getSelectedIndustryName()?.toLowerCase()}`
                  : "Sign up to support new businesses in consolidated industries"}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSignup} className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting}
                  required
                />
              </div>

              {!isIndustrySpecificSignup && (
                <div>
                  <Label htmlFor="industry">
                    Industry of Interest
                  </Label>
                  <Select
                    value={selectedIndustry}
                    onValueChange={setSelectedIndustry}
                    disabled={submitting}
                    required
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select an industry" />
                    </SelectTrigger>
                    <SelectContent>
                      {industries.map((industry) => (
                        <SelectItem
                          key={industry.id}
                          value={industry.id}
                        >
                          {industry.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Processing...
                  </>
                ) : isIndustrySpecificSignup ? (
                  "Support This Industry"
                ) : (
                  "Join the Movement"
                )}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}

      {/* Navigation Header */}
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-xl font-bold">Decimate</h1>
              <div className="flex items-center gap-6">
                <Button
                  variant="ghost"
                  onClick={() => setCurrentPage("home")}
                  className="flex items-center gap-2"
                >
                  <Home className="w-4 h-4" />
                  Home
                </Button>
                <Button
                  variant="ghost"
                  onClick={() =>
                    setCurrentPage("why-this-matters")
                  }
                  className="flex items-center gap-2"
                >
                  <Info className="w-4 h-4" />
                  Why this matters
                </Button>
              </div>
            </div>
            <Button onClick={() => openDialog()}>
              Join the Movement
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary/5 to-background py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Target className="w-4 h-4" />
            <span>Fighting Corporate Monopolies</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
            Decimate
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto">
            Help break up the monopolies in the US in under 2
            minutes!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="px-8"
              onClick={() => openDialog()}
            >
              Join the Movement
            </Button>

            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="w-5 h-5 text-green-500" />
              <span>Free to join • No spam • Real impact</span>
            </div>
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We're Targeting
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These industries have become dangerously
              consolidated. Help us support the next generation
              of innovative companies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry) => {
              const Icon = industry.icon;
              const progressPercentage = getProgressPercentage(
                industry.signups,
                industry.goal,
              );

              return (
                <Card
                  key={industry.id}
                  className="relative overflow-hidden group hover:shadow-lg transition-shadow"
                >
                  <div
                    className={`absolute top-0 left-0 w-1 h-full ${industry.color}`}
                  />

                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2 rounded-lg ${industry.color} text-white`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">
                          {industry.name}
                        </CardTitle>
                        <CardDescription className="text-sm">
                          {industry.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Progress section - controlled by SHOW_PROGRESS_NUMBERS */}
                    {SHOW_PROGRESS_NUMBERS && (
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span>Progress to 1M signups</span>
                          <Badge variant="secondary">
                            {formatNumber(industry.signups)} /
                            1M
                          </Badge>
                        </div>
                        <Progress
                          value={progressPercentage}
                          className="h-2"
                        />
                        <p className="text-xs text-muted-foreground">
                          {progressPercentage.toFixed(1)}%
                          complete
                        </p>
                      </div>
                    )}

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => openDialog(industry.id)}
                    >
                      Support This Industry
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-muted/30 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Decimate Works
            </h2>
            <p className="text-lg text-muted-foreground">
              A simple three-step process to support innovation
              and competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                1. Sign Up
              </h3>
              <p className="text-muted-foreground">
                Join thousands of others who want to support new
                businesses in your industry of choice.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                2. Reach 1M
              </h3>
              <p className="text-muted-foreground">
                When an industry reaches 1 million signups, we
                know there's enough demand for change.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">
                3. Launch Together
              </h3>
              <p className="text-muted-foreground">
                We partner with innovative startups and help
                them launch to our community of supporters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">
            Ready to Fight Monopolies?
          </h2>
          <p className="text-primary-foreground/80 mb-6 max-w-2xl mx-auto">
            Join the movement to support innovative companies
            and break up industry consolidation. Your signup
            could be the one that changes everything.
          </p>

          <Button
            variant="secondary"
            size="lg"
            className="px-8"
            onClick={() => openDialog()}
          >
            Join Now
          </Button>

          <p className="text-primary-foreground/60 text-sm mt-8">
            © 2025 Decimate. Fighting for fair competition and
            innovation.
          </p>
        </div>
      </footer>
    </div>
  );
}