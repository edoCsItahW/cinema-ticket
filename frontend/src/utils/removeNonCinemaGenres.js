const RemoveUnwantedGenres = (genres) => {
  // 过滤掉非影院类型的流派：纪录片、电视电影、西部片
  return genres.filter(
      (genre) =>
          genre.name !== 'Documentary' && // 纪录片
          genre.name !== 'TV Movie' &&    // 电视电影
          genre.name !== 'Western',       // 西部片
  );
};

export default RemoveUnwantedGenres;
