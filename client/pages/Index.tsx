import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Users, Clock, BarChart3, Heart } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">VolunteerHub</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground/70 hover:text-foreground transition">
              Features
            </a>
            <a href="#how-it-works" className="text-foreground/70 hover:text-foreground transition">
              How It Works
            </a>
            <Link to="/dashboard">
              <Button variant="default" size="sm">
                Get Started
              </Button>
            </Link>
          </nav>
          <div className="md:hidden">
            <Link to="/dashboard">
              <Button variant="default" size="sm">
                Start
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-block mb-4 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
            <span className="text-sm font-medium text-primary">Volunteer Management Made Simple</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            Empower Your Community Volunteers
          </h2>
          <p className="text-xl text-foreground/60 mb-8 max-w-2xl mx-auto">
            Track volunteer signups, manage hours, and build a thriving community of dedicated volunteers. Modern tools for modern volunteering.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Launch Dashboard
              </Button>
            </Link>
            <Link to="/hours">
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                View Hours
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gradient-to-b from-white to-slate-50 py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Everything You Need</h3>
            <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
              Powerful features designed specifically for volunteer management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl p-8 border border-border hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2">Volunteer Signups</h4>
              <p className="text-foreground/60">
                Easy signup process for new volunteers to join your cause
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl p-8 border border-border hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition">
                <Clock className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2">Hours Tracking</h4>
              <p className="text-foreground/60">
                Track and manage volunteer hours with precision
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl p-8 border border-border hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-primary/20 transition">
                <BarChart3 className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2">Analytics</h4>
              <p className="text-foreground/60">
                Visualize volunteer engagement and impact metrics
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-white rounded-xl p-8 border border-border hover:border-primary/50 transition group">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition">
                <Heart className="w-6 h-6 text-secondary" />
              </div>
              <h4 className="font-bold text-lg text-foreground mb-2">Impact Tracking</h4>
              <p className="text-foreground/60">
                See the real-world impact of your volunteer work
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="container mx-auto px-4 py-20 md:py-32">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">How It Works</h3>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Three simple steps to get your volunteers organized
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {/* Step 1 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4">
              1
            </div>
            <h4 className="font-bold text-lg text-foreground mb-2">Sign Up</h4>
            <p className="text-foreground/60">
              Volunteers create their accounts and join your organization
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-secondary text-secondary-foreground rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4">
              2
            </div>
            <h4 className="font-bold text-lg text-foreground mb-2">Log Hours</h4>
            <p className="text-foreground/60">
              Easily log hours worked on various volunteer activities
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-2xl mx-auto mb-4">
              3
            </div>
            <h4 className="font-bold text-lg text-foreground mb-2">Analyze & Impact</h4>
            <p className="text-foreground/60">
              View detailed analytics and measure your volunteer impact
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Started?</h3>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Join organizations worldwide managing their volunteers with VolunteerHub
          </p>
          <Link to="/dashboard">
            <Button
              size="lg"
              variant="secondary"
              className="hover:bg-secondary/90"
            >
              Launch Your Dashboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-slate-50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-bold text-foreground">VolunteerHub</span>
              </div>
              <p className="text-sm text-foreground/60">
                Empowering communities through volunteer management
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#features" className="hover:text-foreground transition">Features</a></li>
                <li><a href="#how-it-works" className="hover:text-foreground transition">How It Works</a></li>
                <li><a href="#" className="hover:text-foreground transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition">About</a></li>
                <li><a href="#" className="hover:text-foreground transition">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-foreground/60">
                <li><a href="#" className="hover:text-foreground transition">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-foreground/60">
            <p>&copy; 2024 VolunteerHub. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground transition">Twitter</a>
              <a href="#" className="hover:text-foreground transition">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
