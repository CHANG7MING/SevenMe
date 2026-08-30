export type StudioPhoto = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl: string;
  width?: number;
  height?: number;
  latitude?: number | null;
  longitude?: number | null;
  visible: boolean;
  createdAt: string;
  updatedAt?: string;
};

export type StudioArticle = {
  id: string;
  title: string;
  summary: string;
  body: string;
  date: string;
  visible: boolean;
  createdAt: string;
  updatedAt: string;
};

export type StudioContent = {
  photos: StudioPhoto[];
  articles: StudioArticle[];
};

export const emptyStudioContent: StudioContent = { photos: [], articles: [] };
