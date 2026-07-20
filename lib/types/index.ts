// User Types
export interface User {
  id?: number;
  name: string;
  email: string;
  password: string;
  role?: string;
  created_at?: string;
}

export type CreateUserInput = Omit<User, "id" | "created_at">;
export type UpdateUserInput = Partial<CreateUserInput>;

// Category Types
export interface Category {
  id?: number;
  name: string;
  slug: string;
  description?: string;
  created_at?: string;
}

export type CreateCategoryInput = Omit<Category, "id" | "created_at">;
export type UpdateCategoryInput = Partial<CreateCategoryInput>;

// Tag Types
export interface Tag {
  id?: number;
  name: string;
  slug: string;
}

export type CreateTagInput = Omit<Tag, "id">;
export type UpdateTagInput = Partial<CreateTagInput>;

// Post Types
export interface Post {
  id?: number;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  featured_image?: string;
  status?: "draft" | "published" | "archived";
  category_id?: number;
  author_id: number;
  published_at?: string;
  created_at?: string;
  updated_at?: string;
}

export type CreatePostInput = Omit<Post, "id" | "created_at" | "updated_at">;
export type UpdatePostInput = Partial<CreatePostInput>;

// PostTag (Junction Table) Types
export interface PostTag {
  post_id: number;
  tag_id: number;
}

export type CreatePostTagInput = PostTag;

// Comment Types
export type CommentStatus = "pending" | "approved" | "spam";

export interface Comment {
  id?: number;
  post_id: number;
  name: string;
  email: string;
  comment: string;
  status?: CommentStatus;
  created_at?: string;
}

export type CreateCommentInput = Omit<Comment, "id" | "created_at">;
export type UpdateCommentInput = Partial<Omit<CreateCommentInput, "post_id">>;

// Pagination Types
export interface PaginationOptions {
  limit?: number;
  offset?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiErrorResponse {
  success: false;
  error: string;
  message?: string;
}
