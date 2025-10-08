// types/blog.ts

export type Author = {
  name: string;
  image: {
    asset: {
      url: string;
    };
  };
  bio?: string;
  _id?: string;
  _ref?: string;
};

export type Blog = {
  _id: string;
  title: string;
  slug: {
    current: string;
  };
  excerpt?: string;
  body?: any; 
  mainImage?: {
    asset: {
      url: string;
    };
    alt?: string;
  };
  author?: Author;
  tags?: string[];
  publishedAt?: string;
  categories?: any[];
};
