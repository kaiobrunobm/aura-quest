export interface User {
  id: string;
  email: string;
  name?: string | null;
  googleId: string;
  avatarUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  groupsJoined?: Group[];
}

export interface Group {
  id: string;
  name: string;
  totalAura: number;
  createdAt: string;
  updatedAt: string;
  creatorId: string;
  members?: User[];
  posts?: Post[];
}

export interface Post {
  id: string;
  content: string;
  photoUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  authorId: string;
  groupId: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (idToken: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}
