import { type Author } from "./author";
import { GalleryItem } from "./galleryItem";
import { TechnicalData } from "./technicalData";

export type Post = {
  slug: string;
  title: string;
  date: string;
  coverImage: string;
  author: Author;
  excerpt: string;
  ogImage: {
    url: string;
  };
  content: string;
  preview?: boolean;
  technicalData?: TechnicalData;
  gallery?: GalleryItem[];
};
