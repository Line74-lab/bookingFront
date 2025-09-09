"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Clock,
  DollarSign,
  ArrowLeft,
  Calendar,
  Star,
} from "lucide-react";
import Link from "next/link";
import { Service } from "@/types";
import { useVenue } from "@/hooks/useVenues";
import { useAuthHook } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { CreateBookingDialog } from "../user/create-booking-dialog";

interface VenueDetailSectionProps {
  venueId: number;
}

export function VenueDetailSection({ venueId }: VenueDetailSectionProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [isBookingDialogOpen, setIsBookingDialogOpen] = useState(false);
  const auth = useAuthHook();
  const [serviceId, setServiceId] = useState("");
  const { data: venue, isLoading } = useVenue(`${venueId}`);
  useEffect(() => {
    if (venue) {
      setServices(venue.services);
    }
  }, [venue]);
  const router = useRouter();
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "ETB",
    }).format(price);
  };

  const onBookCall = () => {
    if (!auth.isAuthenticated) return router.push("/login");
    setIsBookingDialogOpen(true);
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
    }
    return `${mins}m`;
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-64 bg-muted rounded-lg mb-8" />
          <div className="h-8 bg-muted rounded w-1/3 mb-4" />
          <div className="h-4 bg-muted rounded w-1/2 mb-8" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-48 bg-muted rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Venue Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The venue you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/venues">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Venues
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Link href="/venues">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Venues
          </Button>
        </Link>
      </div>

      {/* Venue Hero Section */}
      <div className="relative h-64 md:h-80 rounded-lg overflow-hidden mb-8">
        <img
          src={
            venue.imageUrl ||
            `https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&h=400&fit=crop&crop=center`
          }
          alt={venue.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <div className="absolute bottom-6 left-6 right-6">
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-2 text-balance">
            {venue.name}
          </h1>
          <div className="flex items-center text-white/90 text-lg">
            <MapPin className="h-5 w-5 mr-2" />
            {venue.location}
          </div>
        </div>
        <div className="absolute top-6 right-6">
          <Badge variant="secondary" className="bg-white/90 text-foreground">
            <Star className="h-4 w-4 mr-1 fill-current" />
            4.8 (124 reviews)
          </Badge>
        </div>
      </div>

      {/* Services Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Available Services
            </h2>
            <p className="text-muted-foreground">
              Choose from our premium services at this venue
            </p>
          </div>
          <Badge variant="outline" className="text-sm">
            {services.length} services
          </Badge>
        </div>

        {services.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-muted-foreground mb-4">
                No services are currently available at this venue.
              </div>
              <p className="text-sm text-muted-foreground">
                Please check back later or contact us for more information.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <Card
                key={service.id}
                className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={
                      service.imageUrl ||
                      `https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop&crop=center`
                    }
                    alt={service.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">
                      {formatPrice(service.price)}
                    </Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-balance">
                    {service.name}
                  </CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-1" />
                      {formatDuration(service.duration)}
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {formatPrice(service.price)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">
                    {service.description ||
                      "Premium service experience tailored to your needs."}
                  </p>
                  <Separator className="mb-4" />
                  <Button
                    className="w-full"
                    onClick={() => {
                      setServiceId(`${service.id}`);
                      onBookCall();
                    }}
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
      <CreateBookingDialog
        open={isBookingDialogOpen}
        onOpenChange={setIsBookingDialogOpen}
        serviceId={serviceId}
        serviceName="Premium Spa Treatment"
      />
    </div>
  );
}
