async function FetchGenres(ACCESS_TOKEN) {
  try {
    const response = await fetch(
      'https://api.themoviedb.org/3/genre/movie/list?language=zh-CN',
      {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer ' + ACCESS_TOKEN,
        },
      },
    );
    const data = await response.json();
    return data.genres;
  } catch (error) {
    console.error('获取电影类型时出错:',error);
    return [];
  }
}

export default FetchGenres;
