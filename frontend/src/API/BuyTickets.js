// 虽然不是用户直接可见，但日志信息可以改为中文便于调试
async function BuyTickets(BASE_URL, formData) {
  try {
    const response = await fetch(`${BASE_URL}/order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      console.log('订单成功');
      return true;
    } else {
      console.error('订单失败');
      return false;
    }
  } catch (error) {
    console.error('下单时发生错误:', error);
  }
}

export default BuyTickets;
