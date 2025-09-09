"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuthHook } from "@/hooks/useAuth";
import {
  Search,
  MapPin,
  Calendar,
  Shield,
  Star,
  Users,
  Clock,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { Settings, LogOut, User } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useRouter } from "next/navigation";
export default function HomePage() {
  const router = useRouter();
  const { user, isAuthenticated, isAdmin, logout } = useAuthHook();
  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <MapPin className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-foreground">
                VenueBook
              </span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/venues"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Browse Venues
              </Link>
              <Link
                href="/venues"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                List Your Venue
              </Link>
              <Link
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                How It Works
              </Link>
              <div className="flex items-center space-x-4">
                {!isAuthenticated ? (
                  <>
                    <Link href={"/login"}>
                      <Button variant="outline" size="sm">
                        Sign In
                      </Button>
                    </Link>
                    <Link href={"/signup"}>
                      <Button size="sm">Get Started</Button>
                    </Link>
                  </>
                ) : (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>{user?.name}</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-48">
                      <DropdownMenuItem asChild>
                        <Link href="/dashboard" className="flex items-center">
                          <Calendar className="mr-2 h-4 w-4" />
                          Dashboard
                        </Link>
                      </DropdownMenuItem>
                      {isAdmin && (
                        <DropdownMenuItem asChild>
                          <Link
                            href="/dashboard/admin"
                            className="flex items-center"
                          >
                            <Settings className="mr-2 h-4 w-4" />
                            Admin Panel
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout}>
                        <LogOut className="mr-2 h-4 w-4" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2098&q=80')",
          }}
        />
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground text-balance">
                Book Your Perfect Venue
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground text-balance max-w-2xl mx-auto">
                Discover, Compare, and Reserve Spaces with Ease. From intimate
                gatherings to grand celebrations.
              </p>
            </div>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <Card className="p-2">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search venues, locations, or event types..."
                      className="pl-10 border-0 focus-visible:ring-0"
                    />
                  </div>
                  <Button className="sm:w-auto w-full">
                    Start Your Search
                  </Button>
                </div>
              </Card>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">Venues</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">10k+</div>
                <div className="text-sm text-muted-foreground">Bookings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">4.9</div>
                <div className="text-sm text-muted-foreground">Rating</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Why Choose VenueBook?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              We make venue booking simple, secure, and stress-free for
              everyone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Calendar className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Easy Booking
                </h3>
                <p className="text-muted-foreground">
                  Book your perfect venue in just a few clicks with our
                  intuitive booking system.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Verified Venues
                </h3>
                <p className="text-muted-foreground">
                  All venues are thoroughly verified and reviewed to ensure
                  quality and reliability.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  24/7 Support
                </h3>
                <p className="text-muted-foreground">
                  Our dedicated support team is available around the clock to
                  help you.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  Instant Confirmation
                </h3>
                <p className="text-muted-foreground">
                  Get immediate booking confirmation and peace of mind for your
                  event.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              How It Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Three simple steps to book your perfect venue
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-primary-foreground text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Search & Browse
              </h3>
              <p className="text-muted-foreground">
                Browse through hundreds of verified venues and filter by
                location, capacity, and amenities.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto text-accent-foreground text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Compare & Select
              </h3>
              <p className="text-muted-foreground">
                Compare prices, read reviews, and select the venue that
                perfectly matches your needs.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto text-primary-foreground text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Book & Celebrate
              </h3>
              <p className="text-muted-foreground">
                Complete your booking with secure payment and get ready to
                celebrate at your perfect venue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground text-balance">
                Join Our Community of Venue Owners and Customers
              </h2>
              <p className="text-xl text-primary-foreground/90 text-balance">
                List Your Venue or Find the Perfect Space Today!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                List Your Venue
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Browse Venues
              </Button>
            </div>

            <div className="flex items-center justify-center space-x-8 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 fill-current" />
                <span>4.9/5 Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Quick Setup</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5" />
                <span>Secure Platform</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <MapPin className="w-6 h-6 text-primary" />
                <span className="text-lg font-bold">VenueBook</span>
              </div>
              <p className="text-background/80">
                Making venue booking simple and stress-free for everyone.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">For Customers</h4>
              <div className="space-y-2 text-background/80">
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Browse Venues
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    How It Works
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Reviews
                  </Link>
                </div>
                <div>
                  <Link
                    href="/dashboard"
                    className="hover:text-primary transition-colors"
                  >
                    My Bookings
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">For Venue Owners</h4>
              <div className="space-y-2 text-background/80">
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    List Your Venue
                  </Link>
                </div>
                <div>
                  <Link
                    href="/admin"
                    className="hover:text-primary transition-colors"
                  >
                    Admin Dashboard
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Pricing
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Resources
                  </Link>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Support</h4>
              <div className="space-y-2 text-background/80">
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Help Center
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </div>
                <div>
                  <Link
                    href="#"
                    className="hover:text-primary transition-colors"
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 mt-8 pt-8 text-center text-background/60">
            <p>&copy; 2024 VenueBook. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
