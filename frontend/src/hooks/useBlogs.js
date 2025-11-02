import { useQuery, useMutation } from '@tanstack/react-query';
import * as api from '../services/api';
import { queryKeys } from '../lib/queryKeys';

// Get all blogs with pagination
export const useBlogs = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: queryKeys.blogs.list(page, limit),
    queryFn: () => api.getBlogs(page, limit),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
  });
};

// Get single blog by ID
export const useBlogById = (id) => {
  return useQuery({
    queryKey: queryKeys.blogs.detail(id),
    queryFn: () => api.getBlogById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10,
  });
};

// Get blog by slug
export const useBlogBySlug = (slug) => {
  return useQuery({
    queryKey: queryKeys.blogs.bySlug(slug),
    queryFn: () => api.getBlogBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 10,
  });
};

// Search blogs
export const useSearchBlogs = (q, page = 1) => {
  return useQuery({
    queryKey: queryKeys.blogs.search(q, page),
    queryFn: () => api.searchBlogs(q, page),
    enabled: !!q && q.length >= 2,
    staleTime: 1000 * 60 * 5,
  });
};

// Get blog statistics
export const useBlogStats = () => {
  return useQuery({
    queryKey: queryKeys.blogs.stats(),
    queryFn: () => api.getBlogStats(),
    staleTime: 1000 * 60 * 15,
  });
};

// Submit contact form
export const useSubmitContact = () => {
  return useMutation({
    mutationFn: (data) => api.submitContactForm(data),
  });
};
