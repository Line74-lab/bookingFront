"use client";

import { useState, useEffect } from "react";
import { UserLayout } from "./user-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  Users,
  Building2,
  ArrowRight,
  Plus,
} from "lucide-react";
import Link from "next/link";

interface Booking {
  id: string;
  venueName: string;
  serviceName: string;
  date: string;
  time: string;
  status: "confirmed" | "pending" | "cancelled";
  guests: number;
  totalPrice: number;
}

export function UserDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    pending: 0,
    cancelled: 0,
  });

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockBookings: Booking[] = [
      {
        id: "1",
        venueName: "Grand Ballroom",
        serviceName: "Wedding Package",
        date: "2024-03-15",
        time: "18:00",
        status: "confirmed",
        guests: 150,
        totalPrice: 5000,
      },
      {
        id: "2",
        venueName: "Conference Center",
        serviceName: "Business Meeting",
        date: "2024-02-28",
        time: "14:00",
        status: "pending",
        guests: 25,
        totalPrice: 800,
      },
      {
        id: "3",
        venueName: "Garden Pavilion",
        serviceName: "Birthday Party",
        date: "2024-02-10",
        time: "16:00",
        status: "confirmed",
        guests: 40,
        totalPrice: 1200,
      },
      {
        id: "4",
        venueName: "Rooftop Terrace",
        serviceName: "Corporate Event",
        date: "2024-01-20",
        time: "19:00",
        status: "cancelled",
        guests: 80,
        totalPrice: 2500,
      },
    ];

    setBookings(
      mockBookings.sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
    );

    const stats = mockBookings.reduce(
      (acc, booking) => {
        acc.total++;
        acc[booking.status]++;
        return acc;
      },
      { total: 0, confirmed: 0, pending: 0, cancelled: 0 }
    );

    setStats(stats);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800";
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <UserLayout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600">
            Here&apos;s an overview of your bookings and quick access to our
            services.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total Bookings
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">All time bookings</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Confirmed</CardTitle>
              <Users className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {stats.confirmed}
              </div>
              <p className="text-xs text-muted-foreground">Ready to go</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">
                {stats.pending}
              </div>
              <p className="text-xs text-muted-foreground">
                Awaiting confirmation
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Cancelled</CardTitle>
              <Calendar className="h-4 w-4 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                {stats.cancelled}
              </div>
              <p className="text-xs text-muted-foreground">
                Past cancellations
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Explore venues and services to make your next booking
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Button
                className="h-auto flex-col items-start p-6 text-left bg-transparent"
                variant="outline"
                asChild
              >
                <Link href="/venues">
                  <div className="flex items-center gap-3 mb-2">
                    <Building2 className="h-5 w-5 text-blue-600" />
                    <span className="font-semibold">Browse Venues</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Discover amazing venues for your next event
                  </p>
                </Link>
              </Button>

              <Button
                className="h-auto flex-col items-start p-6 text-left bg-transparent"
                variant="outline"
                asChild
              >
                <a href="/services">
                  <div className="flex items-center gap-3 mb-2">
                    <Plus className="h-5 w-5 text-green-600" />
                    <span className="font-semibold">Book Services</span>
                    <ArrowRight className="h-4 w-4 ml-auto" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add services to enhance your venue experience
                  </p>
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Bookings */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Bookings</CardTitle>
              <CardDescription>Your latest venue reservations</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <a href="/my-bookings">View All</a>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {bookings.slice(0, 5).map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-semibold text-gray-900">
                        {booking.venueName}
                      </h4>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      {booking.serviceName}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDate(booking.date)}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {booking.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {booking.guests} guests
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      ${booking.totalPrice.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}

              {bookings.length === 0 && (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No bookings yet
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Start exploring our venues to make your first booking!
                  </p>
                  <Button asChild>
                    <Link href="/venues">Browse Venues</Link>
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </UserLayout>
  );
}
