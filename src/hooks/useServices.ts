"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Service } from "@/types";
import api from "@/lib/api";

export const useServices = () => {
  return useQuery({
    queryKey: ["services"],
    queryFn: async (): Promise<Service[]> => {
      const response = await api.get("/services");
      return response.data;
    },
  });
};

export const useService = (id: string) => {
  return useQuery({
    queryKey: ["service", id],
    queryFn: async (): Promise<Service> => {
      const response = await api.get(`/services/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useServicesByVenue = (venueId: string) => {
  return useQuery({
    queryKey: ["services", "venue", venueId],
    queryFn: async (): Promise<Service[]> => {
      const response = await api.get(`/services?venueId=${venueId}`);
      return response.data;
    },
    enabled: !!venueId,
  });
};

export const useCreateService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: Partial<Service>): Promise<Service> => {
      const response = await api.post("/services", data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
};

export const useUpdateService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Service>;
    }): Promise<Service> => {
      const response = await api.put(`/services/${id}`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["service", variables.id] });
    },
  });
};

export const useDeleteService = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<void> => {
      await api.delete(`/services/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
};
