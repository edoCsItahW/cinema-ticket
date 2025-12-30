async function FetchMovieDetails(id, API_KEY) {
    try {
      const response = await fetch(
        `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}&language=zh-CN`,
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('获取电影详情时出错:', error);
      return null;
    }
  };
  
  export default FetchMovieDetails;