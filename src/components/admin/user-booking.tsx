"use client";

import { useState, useEffect } from "react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, Users, MapPin, Search, Filter } from "lucide-react";
import { UserLayout } from "./user-layout";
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
  venueAddress: string;
  createdAt: string;
}

export function UserBookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filteredBookings, setFilteredBookings] = useState<Booking[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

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
        venueAddress: "123 Elegant St, Downtown",
        createdAt: "2024-01-15T10:00:00Z",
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
        venueAddress: "456 Business Ave, Corporate District",
        createdAt: "2024-01-20T14:30:00Z",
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
        venueAddress: "789 Garden Way, Park Side",
        createdAt: "2024-01-10T09:15:00Z",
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
        venueAddress: "321 Sky High Blvd, Uptown",
        createdAt: "2024-01-05T16:45:00Z",
      },
      {
        id: "5",
        venueName: "Beachside Resort",
        serviceName: "Anniversary Celebration",
        date: "2024-04-22",
        time: "17:30",
        status: "confirmed",
        guests: 60,
        totalPrice: 3200,
        venueAddress: "555 Ocean Drive, Coastal Area",
        createdAt: "2024-02-01T11:20:00Z",
      },
      {
        id: "6",
        venueName: "Historic Manor",
        serviceName: "Graduation Party",
        date: "2024-05-18",
        time: "15:00",
        status: "pending",
        guests: 35,
        totalPrice: 1800,
        venueAddress: "888 Heritage Lane, Old Town",
        createdAt: "2024-02-10T13:45:00Z",
      },
    ];

    setBookings(
      mockBookings.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
    );
    setLoading(false);
  }, []);

  useEffect(() => {
    let filtered = bookings;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (booking) =>
          booking.venueName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          booking.serviceName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by status
    if (statusFilter !== "all") {
      filtered = filtered.filter((booking) => booking.status === statusFilter);
    }

    setFilteredBookings(filtered);
  }, [bookings, searchTerm, statusFilter]);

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

  if (loading) {
    return (
      <UserLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your bookings...</p>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-600">
            View and manage all your venue reservations
          </p>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search venues or services..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="sm:w-48">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Bookings</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <Card
              key={booking.id}
              className="hover:shadow-md transition-shadow"
            >
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {booking.venueName}
                      </h3>
                      <Badge className={getStatusColor(booking.status)}>
                        {booking.status.charAt(0).toUpperCase() +
                          booking.status.slice(1)}
                      </Badge>
                    </div>

                    <p className="text-gray-700 mb-2">{booking.serviceName}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-blue-500" />
                        <span>{formatDate(booking.date)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-blue-500" />
                        <span>{booking.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span>{booking.guests} guests</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-blue-500" />
                        <span className="truncate">{booking.venueAddress}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">
                        ${booking.totalPrice.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500">Total Cost</p>
                    </div>

                    <div className="flex gap-2">
                      {booking.status === "pending" && (
                        <Button size="sm" variant="outline">
                          Modify
                        </Button>
                      )}
                      {booking.status !== "cancelled" && (
                        <Button size="sm" variant="outline">
                          View Details
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          {filteredBookings.length === 0 && (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {searchTerm || statusFilter !== "all"
                    ? "No matching bookings"
                    : "No bookings yet"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "Start exploring our venues to make your first booking!"}
                </p>
                {!searchTerm && statusFilter === "all" && (
                  <Button asChild>
                    <Link href="/venues">Browse Venues</Link>
                  </Button>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </UserLayout>
  );
}
