import { NextRequest, NextResponse } from 'next/server';
import { BlogStorage } from '@/lib/blogStorage';

// GET /api/categories - Get all categories
export async function GET() {
  try {
    const categories = BlogStorage.getAllCategories();

    return NextResponse.json({
      success: true,
      data: categories,
      count: categories.length
    });
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

// POST /api/categories - Create a new category
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    if (!body.name) {
      return NextResponse.json(
        { success: false, error: 'Category name is required' },
        { status: 400 }
      );
    }

    // Generate slug if not provided
    if (!body.slug) {
      body.slug = BlogStorage.generateSlug(body.name);
    }

    const categoryData = {
      name: body.name,
      slug: body.slug,
      description: body.description,
      parentId: body.parentId
    };

    const newCategory = BlogStorage.createCategory(categoryData);

    return NextResponse.json({
      success: true,
      data: newCategory,
      message: 'Category created successfully'
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating category:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create category' },
      { status: 500 }
    );
  }
}
