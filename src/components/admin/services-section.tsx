"use client";

import { useState } from "react";
import { Plus, Edit, Trash2, Clock, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CreateServiceDialog } from "./create-service-dialog";
import { useDeleteService, useServices } from "@/hooks/useServices";
import { Loading } from "../layout/loading";
import { useVenues } from "@/hooks/useVenues";
import { DeleteConfirmationDialog } from "./delete-dialog";
import { toast } from "@/hooks/use-toast";

export function ServicesSection() {
  const [selectedVenueId, setSelectedVenueId] = useState<string>("all");
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { data, isLoading } = useServices();
  const [id, setId] = useState("");
  const { data: Venues, isLoading: isVenueLoading } = useVenues();
  const deleteService = useDeleteService();

  if (isLoading || isVenueLoading) return <Loading />;

  const filteredServices =
    selectedVenueId === "all"
      ? data ?? []
      : data?.filter(
          (service) => service.venueId === Number.parseInt(selectedVenueId)
        ) ?? [];

  const selectedVenue = Venues?.find(
    (venue) => venue.id === Number.parseInt(selectedVenueId)
  );

  const formatPrice = (price: number) => `${price.toLocaleString()} Birr`;
  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const onConfirm = () => {
    if (id) {
      deleteService.mutate(id);
    }
    toast({
      title: "Success",
      description: `Service Deleted successfully`,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Services</h1>
          <p className="text-muted-foreground mt-1">
            Manage services offered at your venues
          </p>
        </div>
        <Button onClick={() => setShowCreateDialog(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Service
        </Button>
      </div>

      {/* Venue Filter */}
      <Card>
        <CardHeader>
          <CardTitle>Filter by Venue</CardTitle>
          <CardDescription>
            Select a venue to view its services, or view all services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select value={selectedVenueId} onValueChange={setSelectedVenueId}>
            <SelectTrigger className="w-full max-w-md">
              <SelectValue placeholder="Select a venue" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Venues</SelectItem>
              {Venues?.map((venue) => (
                <SelectItem key={venue.id} value={venue.id.toString()}>
                  {venue.name} - {venue.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {selectedVenueId === "all"
                ? "Total Services"
                : "Services at Venue"}
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {filteredServices?.length}
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Average Price
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {filteredServices.length > 0
                ? formatPrice(
                    Math.round(
                      filteredServices.reduce(
                        (sum, service) => sum + service.price,
                        0
                      ) / filteredServices.length
                    )
                  )
                : "0 Birr"}
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Duration
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {filteredServices.length > 0
                ? formatDuration(
                    Math.round(
                      filteredServices.reduce(
                        (sum, service) => sum + service.duration,
                        0
                      ) / filteredServices.length
                    )
                  )
                : "0m"}
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Revenue
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {formatPrice(
                filteredServices.reduce(
                  (sum, service) => sum + service.price,
                  0
                )
              )}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Services Table */}
      <Card>
        <CardHeader>
          <CardTitle>
            {selectedVenueId === "all"
              ? "All Services"
              : `Services at ${selectedVenue?.name || "Selected Venue"}`}
          </CardTitle>
          <CardDescription>
            {selectedVenueId === "all"
              ? "A list of all services across all venues"
              : `Services available at ${
                  selectedVenue?.name || "the selected venue"
                }`}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {filteredServices.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No services found for the selected venue.
              </p>
              <Button
                onClick={() => setShowCreateDialog(true)}
                className="mt-4 gap-2"
                variant="outline"
              >
                <Plus className="h-4 w-4" />
                Add First Service
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service Name</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Duration</TableHead>
                  {selectedVenueId === "all" && <TableHead>Venue</TableHead>}
                  <TableHead>Created</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.map((service) => {
                  const venue = Venues?.find((v) => v.id === service.venueId);
                  return (
                    <TableRow key={service.id}>
                      <TableCell className="font-medium">
                        {service.name}
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <p
                          className="text-sm text-muted-foreground truncate"
                          title={service.description}
                        >
                          {service.description}
                        </p>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">
                            {formatPrice(service.price)}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{formatDuration(service.duration)}</span>
                        </div>
                      </TableCell>
                      {selectedVenueId === "all" && (
                        <TableCell>
                          <Badge variant="outline">{venue?.name}</Badge>
                        </TableCell>
                      )}
                      <TableCell className="text-muted-foreground">
                        {new Date(service.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            onClick={() => {
                              setId(`${service.id}`);
                              setShowDeleteDialog(true);
                            }}
                            variant="ghost"
                            size="sm"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
      <DeleteConfirmationDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={onConfirm}
      />
      <CreateServiceDialog
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
        preselectedVenueId={
          selectedVenueId !== "all"
            ? Number.parseInt(selectedVenueId)
            : undefined
        }
      />
    </div>
  );
}
