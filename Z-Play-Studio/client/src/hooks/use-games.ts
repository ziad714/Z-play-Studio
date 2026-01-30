import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type InsertGame } from "@shared/routes";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

// Helper to handle date strings from API
function parseGameDates(data: any) {
  if (Array.isArray(data)) {
    return data.map((game: any) => ({
      ...game,
      releaseDate: new Date(game.releaseDate),
      createdAt: new Date(game.createdAt),
    }));
  }
  return {
    ...data,
    releaseDate: new Date(data.releaseDate),
    createdAt: new Date(data.createdAt),
  };
}

export function useGames() {
  return useQuery({
    queryKey: [api.games.list.path],
    queryFn: async () => {
      const res = await fetch(api.games.list.path);
      if (!res.ok) throw new Error("Failed to fetch games");
      const data = await res.json();
      return parseGameDates(api.games.list.responses[200].parse(data));
    },
  });
}

export function useGame(id: number) {
  return useQuery({
    queryKey: [api.games.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.games.get.path, { id });
      const res = await fetch(url);
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch game");
      const data = await res.json();
      return parseGameDates(api.games.get.responses[200].parse(data));
    },
    enabled: !!id,
  });
}

export function useCreateGame() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertGame) => {
      // Ensure date is properly formatted for JSON
      const payload = {
        ...data,
        releaseDate: typeof data.releaseDate === 'string' ? data.releaseDate : data.releaseDate.toISOString(),
      };
      
      const res = await fetch(api.games.create.path, {
        method: api.games.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });
      
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create game");
      }
      return api.games.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.games.list.path] });
      toast({
        title: "Protocol Initiated",
        description: "Game data initialized successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Protocol Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useUpdateGame() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertGame>) => {
      const url = buildUrl(api.games.update.path, { id });
      
      // Ensure date is properly formatted if present
      const payload = { ...updates };
      if (payload.releaseDate && typeof payload.releaseDate !== 'string') {
        payload.releaseDate = (payload.releaseDate as Date).toISOString();
      }

      const res = await fetch(url, {
        method: api.games.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to update game");
      }
      return api.games.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.games.list.path] });
      toast({
        title: "System Updated",
        description: "Game parameters modified.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useDeleteGame() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.games.delete.path, { id });
      const res = await fetch(url, { 
        method: api.games.delete.method,
        credentials: "include" 
      });
      
      if (!res.ok) throw new Error("Failed to delete game");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.games.list.path] });
      toast({
        title: "Deletion Confirmed",
        description: "Game record erased from database.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Delete Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useSubmitContact() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch(api.contact.submit.path, {
        method: api.contact.submit.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to send message");
      }
      return api.contact.submit.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      toast({
        title: "Transmission Complete",
        description: "Your message has been received by Z-PLAY command.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Transmission Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}

export function useMessages() {
  return useQuery({
    queryKey: [api.contact.list.path],
    queryFn: async () => {
      const res = await fetch(api.contact.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch messages");
      const data = await res.json();
      return api.contact.list.responses[200].parse(data).map((m: any) => ({
        ...m,
        createdAt: new Date(m.createdAt)
      }));
    },
  });
}

export function useDeleteMessage() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.contact.delete.path, { id });
      const res = await fetch(url, { method: 'DELETE', credentials: "include" });
      if (!res.ok) throw new Error("Failed to delete message");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.contact.list.path] });
      toast({ title: "Purged", description: "Message deleted from history." });
    },
  });
}

export function useStats() {
  return useQuery({
    queryKey: [api.stats.get.path],
    queryFn: async () => {
      const res = await fetch(api.stats.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stats");
      const data = await res.json();
      return api.stats.get.responses[200].parse(data);
    },
  });
}
