import { supabase } from '../config/supabaseClient.js';

export const getCart = async (req, res) => {
  try {
    const userId = req.userId;

    const { data: cartItems, error } = await supabase
      .from('cart_items')
      .select(`
        id, user_id, product_id, quantity,
        products (name, price, image_url, stock)
      `)
      .eq('user_id', userId);

    if (error) throw error;

    const formattedCart = cartItems.map(item => ({
      id: item.id,
      user_id: item.user_id,
      product_id: item.product_id,
      quantity: item.quantity,
      name: item.products?.name,
      price: item.products?.price,
      image_url: item.products?.image_url,
      stock: item.products?.stock,
    }));

    const total = formattedCart.reduce((sum, item) => sum + (parseFloat(item.price) * parseInt(item.quantity)), 0);

    return res.status(200).json({
      success: true,
      data: formattedCart,
      total: total.toFixed(2),
      itemCount: formattedCart.length,
    });
  } catch (error) {
    console.error('Get cart error:', error);
    return res.status(500).json({ success: false, message: 'Server error fetching cart.', error: error.message });
  }
};

export const addToCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { product_id, quantity } = req.body;

    if (!product_id || !quantity || quantity <= 0) {
      return res.status(400).json({ success: false, message: 'Valid Product ID and quantity are required.' });
    }

    const { data: product, error: prodErr } = await supabase.from('products').select('*').eq('id', product_id).single();

    if (prodErr || !product) {
      return res.status(404).json({ success: false, message: 'Product not found.' });
    }

    if (product.stock < quantity) {
      return res.status(400).json({ success: false, message: `Insufficient stock. Only ${product.stock} available.` });
    }

    const { data: existingItems, error: existingErr } = await supabase
      .from('cart_items')
      .select('*')
      .eq('user_id', userId)
      .eq('product_id', product_id);

    if (existingErr) throw existingErr;

    if (existingItems && existingItems.length > 0) {
      const newQuantity = parseInt(existingItems[0].quantity) + parseInt(quantity);
      await supabase.from('cart_items').update({ quantity: newQuantity }).eq('id', existingItems[0].id);
    } else {
      await supabase.from('cart_items').insert([{ user_id: userId, product_id, quantity }]);
    }

    return res.status(200).json({ success: true, message: 'Product added to cart successfully.' });
  } catch (error) {
    console.error('Add to cart error:', error);
    return res.status(500).json({ success: false, message: 'Server error adding to cart.', error: error.message });
  }
};

export const updateCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ success: false, message: 'Quantity must be greater than 0.' });
    }

    const { data: cartItem, error: cartErr } = await supabase.from('cart_items').select('*').eq('id', itemId).eq('user_id', userId).single();

    if (cartErr || !cartItem) {
      return res.status(404).json({ success: false, message: 'Cart item not found.' });
    }

    const { data: product, error: prodErr } = await supabase.from('products').select('stock').eq('id', cartItem.product_id).single();

    if (product && product.stock < quantity) {
      return res.status(400).json({ success: false, message: `Insufficient stock. Only ${product.stock} available.` });
    }

    await supabase.from('cart_items').update({ quantity }).eq('id', itemId);

    return res.status(200).json({ success: true, message: 'Cart item updated successfully.' });
  } catch (error) {
    console.error('Update cart error:', error);
    return res.status(500).json({ success: false, message: 'Server error updating cart.', error: error.message });
  }
};

export const removeFromCart = async (req, res) => {
  try {
    const userId = req.userId;
    const { itemId } = req.params;

    const { error, count } = await supabase.from('cart_items').delete({ count: 'exact' }).eq('id', itemId).eq('user_id', userId);

    if (error || count === 0) {
      return res.status(404).json({ success: false, message: 'Cart item not found.' });
    }

    return res.status(200).json({ success: true, message: 'Item removed from cart successfully.' });
  } catch (error) {
    console.error('Remove from cart error:', error);
    return res.status(500).json({ success: false, message: 'Server error removing from cart.', error: error.message });
  }
};

export const clearCart = async (req, res) => {
  try {
    const userId = req.userId;
    await supabase.from('cart_items').delete().eq('user_id', userId);
    return res.status(200).json({ success: true, message: 'Cart cleared successfully.' });
  } catch (error) {
    console.error('Clear cart error:', error);
    return res.status(500).json({ success: false, message: 'Server error clearing cart.', error: error.message });
  }
};
