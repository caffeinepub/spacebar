import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSubmitInquiry() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      message,
    }: {
      name: string;
      email: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      await actor.submitInquiry(name, email, message);
    },
  });
}

export function usePortfolioProjects() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["portfolioProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllPortfolioProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddDefaultProjects() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.addDefaultPortfolioProjects();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["portfolioProjects"] });
    },
  });
}

export function useUpdateProjectTitle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      projectId,
      newTitle,
    }: { projectId: bigint; newTitle: string }) => {
      if (!actor) throw new Error("Not connected");
      await actor.updateProjectTitle(projectId, newTitle);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["portfolioProjects"] });
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllInquiries() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["allInquiries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllInquiries();
    },
    enabled: !!actor && !isFetching,
  });
}
