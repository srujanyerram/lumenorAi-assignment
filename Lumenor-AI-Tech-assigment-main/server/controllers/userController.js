import { supabase } from '../config/supabaseClient.js';

export const getAllUsers = async (req, res) => {
  try {
    const { limit = 20, offset = 0, search } = req.query;

    let query = supabase.from('users').select('id, email, name, phone, address, city, state, created_at', { count: 'exact' });

    if (search) {
      query = query.or(`name.ilike.%${search}%,email.ilike.%${search}%`);
    }

    const rangeStart = parseInt(offset);
    const rangeEnd = rangeStart + parseInt(limit) - 1;
    query = query.range(rangeStart, rangeEnd);

    const { data: users, count, error } = await query;
    if (error) throw error;

    return res.status(200).json({
      success: true,
      data: users,
      total: count,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
  } catch (error) {
    console.error('Get all users error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching users.', error: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { userId } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, name, phone, address, city, state, created_at')
      .eq('id', userId)
      .single();

    if (error || !user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const { data: orders, error: ordersError } = await supabase
      .from('orders')
      .select('id, total_amount, status, created_at')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(5);

    return res.status(200).json({
      success: true,
      data: { ...user, orders: orders || [] },
    });
  } catch (error) {
    console.error('Get user error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching user.', error: error.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, phone, address, city, state, pincode } = req.body;

    const updates = {};
    if (name) updates.name = name;
    if (phone !== undefined) updates.phone = phone;
    if (address !== undefined) updates.address = address;
    if (city !== undefined) updates.city = city;
    if (state !== undefined) updates.state = state;
    if (pincode !== undefined) updates.pincode = pincode;

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ success: false, message: 'No fields to update.' });
    }

    const { data, error } = await supabase
      .from('users')
      .update(updates)
      .eq('id', userId)
      .select();

    if (error || data.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found or update failed.' });
    }

    return res.status(200).json({ success: true, message: 'User updated successfully.' });
  } catch (error) {
    console.error('Update user error:', error);
    return res.status(500).json({ success: false, message: 'Server error updating user.', error: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const { error, count } = await supabase
      .from('users')
      .delete({ count: 'exact' })
      .eq('id', userId);

    if (error || count === 0) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    return res.status(200).json({ success: true, message: 'User deleted successfully.' });
  } catch (error) {
    console.error('Delete user error:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting user.', error: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const { count: totalUsers } = await supabase.from('users').select('*', { count: 'exact', head: true });
    const { count: totalProducts } = await supabase.from('products').select('*', { count: 'exact', head: true });
    const { count: totalOrders } = await supabase.from('orders').select('*', { count: 'exact', head: true });
    
    // Revenue sum logic
    const { data: revData, error: revErr } = await supabase
      .from('orders')
      .select('total_amount')
      .neq('status', 'cancelled');
      
    let totalRevenue = 0;
    if (revData && !revErr) {
      totalRevenue = revData.reduce((sum, order) => sum + parseFloat(order.total_amount), 0);
    }

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers: totalUsers || 0,
        totalProducts: totalProducts || 0,
        totalOrders: totalOrders || 0,
        totalRevenue: totalRevenue || 0,
      },
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching stats.', error: error.message });
  }
};
