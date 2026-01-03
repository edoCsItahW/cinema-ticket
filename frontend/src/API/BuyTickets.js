async function BuyTickets(BASE_URL, formData) {
  try {
    // 保存订单到 localStorage
    const orders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    const newOrder = {
      ...formData,
      orderId: Date.now().toString(),
      orderDate: new Date().toISOString()
    };

    orders.push(newOrder);
    localStorage.setItem('userOrders', JSON.stringify(orders));

    console.log('订单成功保存');
    return true;
  } catch (error) {
    console.error('下单时发生错误:', error);
    return false;
  }
}

export default BuyTickets;