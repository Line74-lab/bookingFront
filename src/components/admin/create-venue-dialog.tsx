"use client";

import type React from "react";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
// import { venueApi } from "@/lib/api"
import { useToast } from "@/hooks/use-toast";
import { useCreateVenue, useUpdateVenue } from "@/hooks/useVenues";

interface CreateVenueDialogProps {
  open: boolean;
  type: string;
  onOpenChange: (open: boolean) => void;
  onVenueCreated?: () => void;
  initialData: { id: string; name: string; location: string; imageUrl: string };
}

export function CreateVenueDialog({
  initialData,
  type,
  open,
  onOpenChange,
  onVenueCreated,
}: CreateVenueDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    imageUrl: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const mutation = useCreateVenue();
  const editMutation = useUpdateVenue();

  useEffect(() => {
    setFormData({
      name: initialData.name,
      location: initialData.location,
      imageUrl: initialData.location,
    });
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      switch (type) {
        case "Edit":
          editMutation.mutate({ id: initialData.id, data: formData });
          break;
        case "Create":
          mutation.mutate(formData);
          break;
      }
      toast({
        title: "Success",
        description: `Venue ${type} successfully`,
      });
      onOpenChange(false);
      setFormData({ name: "", location: "", imageUrl: "" });
      onVenueCreated?.();
    } catch (error) {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create venue",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{type} New Venue</DialogTitle>
          <DialogDescription>
            Add a new venue location to your system. You can add services to
            this venue later.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Venue Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter venue name"
                required
                disabled={isLoading}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                placeholder="Enter venue address"
                required
                disabled={isLoading}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="name">Image Rrl </Label>
            <Input
              id="imageUrl"
              value={formData.imageUrl}
              onChange={(e) =>
                setFormData({ ...formData, imageUrl: e.target.value })
              }
              placeholder="Enter Image Url"
              required
              disabled={isLoading}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Creating..." : "Create Venue"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
