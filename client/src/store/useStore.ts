
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ProfileData } from '@/lib/mockProfiles';

// Default initial state for a new user
const initialProfile: ProfileData = {
  slug: "",
  name: "",
  title: "",
  location: "",
  avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop", // placeholder
  heroImage: "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&h=800&fit=crop", // placeholder
  galleryImages: [],
  achievements: [],
  instagramHandle: "",
  youtubeUrl: "",
  bio: "",
  whatsapp: "",
  email: "",
  themeColor: "rose",
};

interface AppState {
  // The "current user" session (mocking a logged in user)
  currentUser: ProfileData | null;
  isAuthenticated: boolean;
  
  // Actions
  login: (email: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<ProfileData>) => void;
  publishProfile: () => void;
  
  // Mock CRM Data
  leads: Array<{ id: string; name: string; email: string; message: string; date: string; status: 'new' | 'contacted' }>;
  addLead: (lead: { name: string; email: string; message: string }) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      currentUser: null,
      isAuthenticated: false,
      leads: [
        { id: '1', name: 'Marcos Souza', email: 'marcos@example.com', message: 'Gostaria de saber valores da consultoria.', date: '2024-03-10', status: 'new' },
        { id: '2', name: 'Julia Paes', email: 'julia@example.com', message: 'Tem horário para semana que vem?', date: '2024-03-09', status: 'contacted' },
      ],

      login: (email) => set({ 
        isAuthenticated: true, 
        currentUser: { ...initialProfile, email } // Initialize with default profile structure
      }),

      logout: () => set({ isAuthenticated: false, currentUser: null }),

      updateProfile: (data) => set((state) => ({
        currentUser: state.currentUser ? { ...state.currentUser, ...data } : null
      })),

      publishProfile: () => {
        // In a real app, this would save to the DB. 
        // Here we just ensure the slug is set so we can "visit" it.
        set((state) => {
            if (!state.currentUser) return {};
            // If no slug, generate one from name
            const slug = state.currentUser.slug || state.currentUser.name.toLowerCase().replace(/\s+/g, '-');
            return {
                currentUser: { ...state.currentUser, slug }
            };
        });
      },

      addLead: (lead) => set((state) => ({
        leads: [
          { ...lead, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString().split('T')[0], status: 'new' },
          ...state.leads
        ]
      })),
    }),
    {
      name: 'pro-profile-saas-storage', // name of the item in the storage (must be unique)
    }
  )
);
