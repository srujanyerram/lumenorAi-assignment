import { supabase } from '../config/supabaseClient.js';

export const getAllProducts = async (req, res) => {
  try {
    const { category, search, limit = 12, offset = 0 } = req.query;

    let query = supabase.from('products').select('*', { count: 'exact' });

    if (category) {
      query = query.eq('category_id', category);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,description.ilike.%${search}%`);
    }

    const rangeStart = parseInt(offset);
    const rangeEnd = rangeStart + parseInt(limit) - 1;
    query = query.range(rangeStart, rangeEnd);

    const { data: products, count, error } = await query;

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data: products,
      total: count,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
  } catch (error) {
    console.error('Get products error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching products.',
      error: error.message,
    });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error('Get product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching product.',
      error: error.message,
    });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category_id, image_url, stock } = req.body;

    if (!name || !price || !category_id) {
      return res.status(400).json({
        success: false,
        message: 'Name, price, and category_id are required.',
      });
    }

    const { error } = await supabase.from('products').insert([
      { name, description: description || null, price, category_id, image_url: image_url || null, stock: stock || 0 }
    ]);

    if (error) throw error;

    return res.status(201).json({
      success: true,
      message: 'Product created successfully.',
    });
  } catch (error) {
    console.error('Create product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error creating product.',
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category_id, image_url, stock } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (description !== undefined) updates.description = description;
    if (price) updates.price = price;
    if (category_id) updates.category_id = category_id;
    if (image_url !== undefined) updates.image_url = image_url;
    if (stock !== undefined) updates.stock = stock;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No fields to update.',
      });
    }

    const { data, error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id)
      .select();

    if (error || data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or update failed.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
    });
  } catch (error) {
    console.error('Update product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error updating product.',
      error: error.message,
    });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const { error, count } = await supabase
      .from('products')
      .delete({ count: 'exact' })
      .eq('id', id);

    if (error || count === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
    });
  } catch (error) {
    console.error('Delete product error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error deleting product.',
      error: error.message,
    });
  }
};

export const getCategories = async (req, res) => {
  try {
    const { data: categories, error } = await supabase.from('categories').select('*');

    if (error) throw error;

    return res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('Get categories error:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error fetching categories.',
      error: error.message,
    });
  }
};
