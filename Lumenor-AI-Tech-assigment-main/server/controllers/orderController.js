import { supabase } from '../config/supabaseClient.js';

const getNextId = async (tableName) => {
  const { data, error } = await supabase
    .from(tableName)
    .select('id')
    .order('id', { ascending: false })
    .limit(1);

  if (error) throw error;

  return (data?.[0]?.id || 0) + 1;
};

export const createOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { shipping_address, payment_method } = req.body;

    if (!shipping_address) {
      return res.status(400).json({ success: false, message: 'Shipping address is required.' });
    }

    const { data: cartItems, error: cartErr } = await supabase
      .from('cart_items')
      .select('id, product_id, quantity, products(price)')
      .eq('user_id', userId);

    if (cartErr || !cartItems || cartItems.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty.' });
    }

    const total_amount = cartItems.reduce((sum, item) => sum + (parseFloat(item.products.price) * item.quantity), 0);
    const orderId = await getNextId('orders');

    const { data: orderResult, error: orderErr } = await supabase.from('orders').insert([{
      id: orderId,
      user_id: userId,
      total_amount,
      shipping_address,
      payment_method: payment_method || 'cod',
      status: 'pending'
    }]).select().single();

    if (orderErr) throw orderErr;

    const nextOrderItemId = await getNextId('order_items');

    const orderItemsPayload = cartItems.map((item, index) => ({
      id: nextOrderItemId + index,
      order_id: orderId,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.products.price
    }));

    await supabase.from('order_items').insert(orderItemsPayload);

    await supabase.from('cart_items').delete().eq('user_id', userId);

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully.',
      orderId,
      total_amount: total_amount.toFixed(2),
    });
  } catch (error) {
    console.error('Create order error:', error);
    return res.status(500).json({ success: false, message: 'Server error creating order.', error: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.userId;
    const { limit = 10, offset = 0 } = req.query;

    const rangeStart = parseInt(offset);
    const rangeEnd = rangeStart + parseInt(limit) - 1;

    const { data: orders, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(name, image_url))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(rangeStart, rangeEnd);

    if (error) throw error;

    const formattedOrders = orders.map(order => ({
      ...order,
      items: order.order_items.map(oi => ({
        ...oi,
        name: oi.products?.name,
        image_url: oi.products?.image_url,
      }))
    }));

    return res.status(200).json({
      success: true,
      data: formattedOrders,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
  } catch (error) {
    console.error('Get my orders error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching orders.', error: error.message });
  }
};

export const getOrderById = async (req, res) => {
  try {
    const userId = req.userId;
    const { orderId } = req.params;

    const { data: order, error } = await supabase
      .from('orders')
      .select('*, order_items(*, products(name, image_url))')
      .eq('id', orderId)
      .eq('user_id', userId)
      .single();

    if (error || !order) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    const formattedOrder = {
      ...order,
      items: order.order_items.map(oi => ({
        ...oi,
        name: oi.products?.name,
        image_url: oi.products?.image_url,
      }))
    };

    return res.status(200).json({
      success: true,
      data: formattedOrder,
    });
  } catch (error) {
    console.error('Get order error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching order.', error: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const { limit = 20, offset = 0, status } = req.query;

    let query = supabase
      .from('orders')
      .select('*, users(name, email), order_items(*, products(name, image_url))')
      .order('created_at', { ascending: false });

    if (status) {
      query = query.eq('status', status);
    }

    const rangeStart = parseInt(offset);
    const rangeEnd = rangeStart + parseInt(limit) - 1;
    query = query.range(rangeStart, rangeEnd);

    const { data: orders, error } = await query;

    if (error) throw error;

    const formattedOrders = orders.map(order => ({
      ...order,
      name: order.users?.name,
      email: order.users?.email,
      items: order.order_items.map(oi => ({
        ...oi,
        name: oi.products?.name,
        image_url: oi.products?.image_url,
      }))
    }));

    return res.status(200).json({
      success: true,
      data: formattedOrders,
      limit: parseInt(limit),
      offset: parseInt(offset),
    });
  } catch (error) {
    console.error('Get all orders error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching orders.', error: error.message });
  }
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const { data, error } = await supabase.from('orders').update({ status }).eq('id', orderId).select();

    if (error || data.length === 0) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    return res.status(200).json({ success: true, message: 'Order status updated successfully.' });
  } catch (error) {
    console.error('Update order status error:', error);
    return res.status(500).json({ success: false, message: 'Server error updating order status.', error: error.message });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const { error, count } = await supabase.from('orders').delete({ count: 'exact' }).eq('id', orderId);

    if (error || count === 0) {
      return res.status(404).json({ success: false, message: 'Order not found.' });
    }

    return res.status(200).json({ success: true, message: 'Order deleted successfully.' });
  } catch (error) {
    console.error('Delete order error:', error);
    return res.status(500).json({ success: false, message: 'Server error deleting order.', error: error.message });
  }
};
