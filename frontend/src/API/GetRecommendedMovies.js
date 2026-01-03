async function GetRecommendedMovies(userId) {
  try {
    // 模拟延迟
    await new Promise(resolve => setTimeout(resolve, 500));

    // 如果没有用户ID，返回模拟的推荐数据
    if (!userId) {
      console.log('未提供用户ID，返回模拟推荐数据');
      // 返回一些常见的电影类型
      return {
        userId: 'mock-user',
        movieGenres: ['Action', 'Comedy', 'Drama'],
        recommendedMovies: []
      };
    }

    // 尝试从localStorage获取用户订单历史
    const orders = JSON.parse(localStorage.getItem('userOrders') || '[]');
    const userOrders = orders.filter(order => order.customerId === userId);

    if (userOrders.length === 0) {
      console.log('用户无历史订单，返回默认推荐');
      return {
        userId,
        movieGenres: ['Action', 'Adventure', 'Sci-Fi'], // 默认推荐
        recommendedMovies: []
      };
    }

    // 分析用户历史订单中的电影类型
    const genreCount = {};
    userOrders.forEach(order => {
      if (order.movieGenres) {
        const genres = order.movieGenres.split(',').map(g => g.trim());
        genres.forEach(genre => {
          genreCount[genre] = (genreCount[genre] || 0) + 1;
        });
      }
    });

    // 获取最常看的3个类型
    const topGenres = Object.entries(genreCount)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([genre]) => genre);

    return {
      userId,
      movieGenres: topGenres.length > 0 ? topGenres : ['Action', 'Comedy', 'Drama'],
      recommendedMovies: []
    };
  } catch (error) {
    console.error('获取推荐电影时出错:', error);
    // 出错时返回模拟数据
    return {
      userId,
      movieGenres: ['Action', 'Comedy', 'Drama'],
      recommendedMovies: []
    };
  }
}

export default GetRecommendedMovies;