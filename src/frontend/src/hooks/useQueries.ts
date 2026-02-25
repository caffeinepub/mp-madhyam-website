import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type {
  SiteSettings,
  Service,
  Officer,
  AboutSection,
  ContactInfo,
  UserProfile,
  UserRole,
} from '../backend.d';

// Site Settings
export function useGetSiteSettings() {
  const { actor, isFetching } = useActor();
  return useQuery<SiteSettings>({
    queryKey: ['siteSettings'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getSiteSettings();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateSiteSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (settings: SiteSettings) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateSiteSettings(settings);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['siteSettings'] });
    },
  });
}

// Services
export function useGetServices() {
  const { actor, isFetching } = useActor();
  return useQuery<Service[]>({
    queryKey: ['services'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getServices();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetService(id: string | undefined) {
  const { actor, isFetching } = useActor();
  return useQuery<Service | null>({
    queryKey: ['service', id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getService(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useCreateService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: {
      title: string;
      shortDescription: string;
      detailedContent: string;
      displayOrder: bigint;
      iconUrl: string | null;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createService(
        params.title,
        params.shortDescription,
        params.detailedContent,
        params.displayOrder,
        params.iconUrl
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
}

export function useUpdateService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: {
      id: string;
      title: string;
      shortDescription: string;
      detailedContent: string;
      displayOrder: bigint;
      iconUrl: string | null;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateService(
        params.id,
        params.title,
        params.shortDescription,
        params.detailedContent,
        params.displayOrder,
        params.iconUrl
      );
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
      queryClient.invalidateQueries({ queryKey: ['service', variables.id] });
    },
  });
}

export function useDeleteService() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteService(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] });
    },
  });
}

// Officers
export function useGetOfficers() {
  const { actor, isFetching } = useActor();
  return useQuery<Officer[]>({
    queryKey: ['officers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getOfficers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateOfficer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: {
      name: string;
      designation: string;
      displayOrder: bigint;
      photoUrl: string | null;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createOfficer(params.name, params.designation, params.displayOrder, params.photoUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['officers'] });
    },
  });
}

export function useUpdateOfficer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: {
      id: string;
      name: string;
      designation: string;
      displayOrder: bigint;
      photoUrl: string | null;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateOfficer(params.id, params.name, params.designation, params.displayOrder, params.photoUrl);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['officers'] });
    },
  });
}

export function useDeleteOfficer() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deleteOfficer(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['officers'] });
    },
  });
}

// About Sections
export function useGetAllAboutSections() {
  const { actor, isFetching } = useActor();
  return useQuery<AboutSection[]>({
    queryKey: ['aboutSections'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAboutSections();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateAboutSection() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (params: { id: string; title: string; content: string; displayOrder: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateAboutSection(params.id, params.title, params.content, params.displayOrder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['aboutSections'] });
    },
  });
}

// Contact Info
export function useGetContactInfo() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactInfo>({
    queryKey: ['contactInfo'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getContactInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateContactInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (info: ContactInfo) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateContactInfo(info);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactInfo'] });
    },
  });
}

// User Profile & Role
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ['isCallerAdmin'],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    staleTime: 0, // Always consider data stale
    refetchOnMount: 'always', // Always refetch when component mounts
    refetchOnWindowFocus: true, // Refetch when window regains focus
    retry: 1, // Retry once on failure
  });
}
