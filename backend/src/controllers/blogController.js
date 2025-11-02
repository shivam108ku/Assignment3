const { prisma } = require('../config/database');
const { validateCreateBlog, validateUpdateBlog, slugify } = require('../validators/blogValidators');
const { successResponse, errorResponse } = require('../utils/responses');

// Create Blog (Authors only - requires auth)
exports.createBlog = async (req, res, next) => {
  try {
    const { title, description, content, category, tags, status } = req.body;
    const authorId = req.user.id;

    // Validate input
    const validation = validateCreateBlog({ title, description, content, category, tags, status });
    if (!validation.isValid) {
      return res.status(400).json(
        errorResponse('Validation failed', 400, validation.errors)
      );
    }

    // Generate slug
    let slug = slugify(title);

    // Check if slug already exists
    const existingBlog = await prisma.blog.findUnique({
      where: { slug },
    });

    if (existingBlog) {
      // Add timestamp to make slug unique
      slug = `${slug}-${Date.now()}`;
    }

    // Create blog
    const blog = await prisma.blog.create({
      data: {
        title,
        slug,
        description,
        content,
        category,
        tags: tags || [],
        status: status || 'draft',
        published: status === 'published',
        publishedAt: status === 'published' ? new Date() : null,
        authorId,
      },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    res.status(201).json(
      successResponse(blog, 'Blog created successfully', 201)
    );
  } catch (error) {
    console.error('Create blog error:', error);
    next(error);
  }
};

// Get All Blogs (Public - pagination & filters)
exports.getAllBlogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category, status = 'published', search } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Build filter
    const where = {};
    if (category) where.category = category;
    if (status) where.status = status;
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } },
      ];
    }

    // Get blogs
    const blogs = await prisma.blog.findMany({
      where,
      skip,
      take: parseInt(limit),
      orderBy: { publishedAt: 'desc' },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Get total count
    const total = await prisma.blog.count({ where });

    res.status(200).json(
      successResponse(
        {
          blogs,
          pagination: {
            total,
            pages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
            limit: parseInt(limit),
          },
        },
        'Blogs retrieved successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// Get Single Blog by Slug (Public - increments views)
exports.getBlogBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;

    const blog = await prisma.blog.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
    });

    if (!blog) {
      return res.status(404).json(
        errorResponse('Blog not found', 404)
      );
    }

    // Increment view count
    await prisma.blog.update({
      where: { id: blog.id },
      data: { views: { increment: 1 } },
    });

    // Update views in response
    blog.views += 1;

    res.status(200).json(
      successResponse(blog, 'Blog retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Get Single Blog by ID (Public)
exports.getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const blog = await prisma.blog.findUnique({
      where: { id: parseInt(id) },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!blog) {
      return res.status(404).json(
        errorResponse('Blog not found', 404)
      );
    }

    res.status(200).json(
      successResponse(blog, 'Blog retrieved successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Update Blog (Author only)
exports.updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, content, category, tags, status } = req.body;
    const authorId = req.user.id;

    // Check if blog exists
    const blog = await prisma.blog.findUnique({
      where: { id: parseInt(id) },
    });

    if (!blog) {
      return res.status(404).json(
        errorResponse('Blog not found', 404)
      );
    }

    // Check if user is author
    if (blog.authorId !== authorId) {
      return res.status(403).json(
        errorResponse('You are not authorized to update this blog', 403)
      );
    }

    // Validate input
    const validation = validateUpdateBlog({ title, description, content, category, tags, status });
    if (!validation.isValid) {
      return res.status(400).json(
        errorResponse('Validation failed', 400, validation.errors)
      );
    }

    // Update blog
    const updatedBlog = await prisma.blog.update({
      where: { id: parseInt(id) },
      data: {
        title,
        description,
        content,
        category,
        tags: tags || [],
        status: status || blog.status,
        published: status === 'published',
        publishedAt: status === 'published' && !blog.published ? new Date() : blog.publishedAt,
      },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    res.status(200).json(
      successResponse(updatedBlog, 'Blog updated successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Delete Blog (Author only)
exports.deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const authorId = req.user.id;

    // Check if blog exists
    const blog = await prisma.blog.findUnique({
      where: { id: parseInt(id) },
    });

    if (!blog) {
      return res.status(404).json(
        errorResponse('Blog not found', 404)
      );
    }

    // Check if user is author
    if (blog.authorId !== authorId) {
      return res.status(403).json(
        errorResponse('You are not authorized to delete this blog', 403)
      );
    }

    // Delete blog
    await prisma.blog.delete({
      where: { id: parseInt(id) },
    });

    res.status(200).json(
      successResponse(null, 'Blog deleted successfully')
    );
  } catch (error) {
    next(error);
  }
};

// Get Author's Blogs (Author only)
exports.getMyBlogs = async (req, res, next) => {
  try {
    const authorId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const blogs = await prisma.blog.findMany({
      where: { authorId },
      skip,
      take: parseInt(limit),
      orderBy: { createdAt: 'desc' },
      include: {
        author: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    const total = await prisma.blog.count({ where: { authorId } });

    res.status(200).json(
      successResponse(
        {
          blogs,
          pagination: {
            total,
            pages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
          },
        },
        'Your blogs retrieved successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// Get Blog Statistics (Public)
exports.getBlogStats = async (req, res, next) => {
  try {
    const total = await prisma.blog.count();
    const published = await prisma.blog.count({ where: { status: 'published' } });
    const draft = await prisma.blog.count({ where: { status: 'draft' } });
    
    const topBlogs = await prisma.blog.findMany({
      where: { status: 'published' },
      orderBy: { views: 'desc' },
      take: 5,
      select: {
        id: true,
        title: true,
        views: true,
      },
    });

    const categories = await prisma.blog.groupBy({
      by: ['category'],
      _count: true,
      where: { status: 'published' },
    });

    res.status(200).json(
      successResponse(
        {
          total,
          published,
          draft,
          topBlogs,
          categories,
        },
        'Blog statistics retrieved successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};

// Search Blogs (Public)
exports.searchBlogs = async (req, res, next) => {
  try {
    const { q, category, page = 1, limit = 10 } = req.query;

    if (!q || q.length < 2) {
      return res.status(400).json(
        errorResponse('Search query must be at least 2 characters', 400)
      );
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const where = {
      status: 'published',
      OR: [
        { title: { contains: q, mode: 'insensitive' } },
        { description: { contains: q, mode: 'insensitive' } },
        { tags: { has: q } },
      ],
    };

    if (category) {
      where.category = category;
    }

    const blogs = await prisma.blog.findMany({
      where,
      skip,
      take: parseInt(limit),
      orderBy: { publishedAt: 'desc' },
      include: {
        author: {
          select: {
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    const total = await prisma.blog.count({ where });

    res.status(200).json(
      successResponse(
        {
          blogs,
          pagination: {
            total,
            pages: Math.ceil(total / parseInt(limit)),
            currentPage: parseInt(page),
            query: q,
          },
        },
        'Search results retrieved successfully'
      )
    );
  } catch (error) {
    next(error);
  }
};
