"use client";

import { useState } from "react";
import { Plus, Edit, Eye, MapPin, Trash } from "lucide-react";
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
import { CreateVenueDialog } from "./create-venue-dialog";
import { useDeleteVenue, useVenues } from "@/hooks/useVenues";
import { DeleteConfirmationDialog } from "./delete-dialog";
import { toast } from "@/hooks/use-toast";
import { Loading } from "../layout/loading";

// Mock data for venues
const mockVenues = [
  {
    id: 1,
    name: "Grand Ballroom",
    location: "123 Main St, Downtown",
    servicesCount: 5,
    createdAt: "2024-01-15",
  },
  {
    id: 2,
    name: "Garden Pavilion",
    location: "456 Park Ave, Uptown",
    servicesCount: 3,
    createdAt: "2024-02-20",
  },
  {
    id: 3,
    name: "Rooftop Terrace",
    location: "789 Sky Blvd, Midtown",
    servicesCount: 7,
    createdAt: "2024-03-10",
  },
];

export function VenuesSection() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { data, isLoading } = useVenues();
  const [type, setType] = useState("Create");
  const [id, setId] = useState("");
  const [initialData, setInitialData] = useState({
    id: "",
    name: "",
    location: "",
    imageUrl: "",
  });
  const deleteMutation = useDeleteVenue();
  const onDelete = () => {
    if (id.length === 0) return;
    try {
      deleteMutation.mutate(id);

      toast({
        title: "Success",
        description: `Deleted ${type} successfully`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create venue",
        variant: "destructive",
      });
    }
  };
  if (isLoading) return <Loading />;
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Venues</h1>
          <p className="text-muted-foreground mt-1">
            Manage your venue locations and their services
          </p>
        </div>
        <Button
          onClick={() => {
            setInitialData({ id: "", name: "", location: "", imageUrl: "" });
            setType("Create");
            setShowCreateDialog(true);
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          Add Venue
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Venues
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {data?.length}
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Services
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {data?.reduce(
                (sum, venue) => sum + (venue?.services?.length ?? 0),
                0
              )}
            </CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Locations
            </CardTitle>
            <CardDescription className="text-2xl font-bold text-foreground">
              {data?.length}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      {/* Venues Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Venues</CardTitle>
          <CardDescription>
            A list of all your venue locations and their details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Created</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data?.map((venue) => (
                <TableRow key={venue.id}>
                  <TableCell className="font-medium">{venue.name}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      {venue.location}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">
                      {venue.services?.length} services
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(venue.createdAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        onClick={() => {
                          setId(`${venue.id}`);
                          setShowDeleteDialog(true);
                        }}
                        variant="ghost"
                        size="sm"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setInitialData({
                            id: `${venue.id}`,
                            name: venue.name,
                            location: venue.location,
                            imageUrl: venue.imageUrl,
                          });

                          setType("Edit");
                          setShowCreateDialog(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <DeleteConfirmationDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        onConfirm={onDelete}
      />
      <CreateVenueDialog
        initialData={initialData}
        type={type}
        open={showCreateDialog}
        onOpenChange={setShowCreateDialog}
      />
    </div>
  );
}
