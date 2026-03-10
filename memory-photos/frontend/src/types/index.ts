export interface User {
  _id: string;
  username: string;
  email: string;
  createdAt: string;
}

export interface Photo {
  _id: string;
  imageUrl: string;
  title: string;
  description: string;
  userId: { _id: string; username: string };
  likes: string[];
  createdAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PhotosResponse {
  photos: Photo[];
  pagination: Pagination;
}
