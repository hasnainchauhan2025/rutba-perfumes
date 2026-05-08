import { createActor } from "@/backend";
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const {
    identity,
    isAuthenticated,
    isInitializing,
    isLoggingIn,
    login,
    clear,
  } = useInternetIdentity();
  const { actor, isFetching } = useActor(createActor);

  const { data: role } = useQuery({
    queryKey: ["userRole", isAuthenticated],
    queryFn: async () => {
      if (!actor || !isAuthenticated) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });

  const { data: isAdmin } = useQuery({
    queryKey: ["isAdmin", isAuthenticated],
    queryFn: async () => {
      if (!actor || !isAuthenticated) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching && isAuthenticated,
    staleTime: 1000 * 60 * 5,
  });

  return {
    identity,
    isAuthenticated,
    isAdmin: isAdmin ?? false,
    role,
    login,
    logout: clear,
    isInitializing,
    isLoggingIn,
  };
}
