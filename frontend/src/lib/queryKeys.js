// Define all query keys in one place for consistency
export const queryKeys = {
  blogs: {
    all: ['blogs'],
    lists: () => [...queryKeys.blogs.all, 'list'],
    list: (page, limit) => [...queryKeys.blogs.lists(), { page, limit }],
    details: () => [...queryKeys.blogs.all, 'detail'],
    detail: (id) => [...queryKeys.blogs.details(), id],
    bySlug: (slug) => [...queryKeys.blogs.details(), slug],
    search: (q, page) => [...queryKeys.blogs.all, 'search', q, page],
    stats: () => [...queryKeys.blogs.all, 'stats'],
  },
  contact: {
    all: ['contact'],
    submit: () => [...queryKeys.contact.all, 'submit'],
  },
};
