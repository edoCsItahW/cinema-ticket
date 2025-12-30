import React, { useEffect, useState } from 'react';
import FetchGenres from '../API/GetGenres';
import RemoveUnwantedGenres from '../utils/removeNonCinemaGenres';

const Genres = ({ setGenreIds }) => {
  const [genres, setGenres] = useState([]);
  const [clickedGenres, setClickedGenres] = useState([]);

  const ACCESS_TOKEN = process.env.REACT_APP_ACCESS_TOKEN || '';

  useEffect(() => {
    const fetchData = async () => {
      const fetchedGenres = await FetchGenres(ACCESS_TOKEN);
      const filteredGenres = RemoveUnwantedGenres(fetchedGenres);
      setGenres(filteredGenres);
      setClickedGenres(Array(filteredGenres.length).fill(false));
    };

    fetchData();
  }, [ACCESS_TOKEN]);

  useEffect(() => {
    const updatedGenreIds = clickedGenres
      .map((clicked, index) => (clicked ? genres[index].id : null))
      .filter((id) => id !== null);
    setGenreIds(updatedGenreIds);
  }, [clickedGenres, genres, setGenreIds]);

  const handleGenreClick = (index) => {
    setClickedGenres((prevClickedGenres) => {
      const newClickedGenres = [...prevClickedGenres];
      newClickedGenres[index] = !newClickedGenres[index];
      return newClickedGenres;
    });
  };

  const genreEmojis = {
    28: '💥', // 动作
    12: '🏞️', // 冒险
    16: '📽️', // 动画
    35: '😂', // 喜剧
    10751: '❤️', // 家庭
    14: '🧙‍♂️', // 奇幻
    9648: '🔍', // 悬疑
    878: '🤖', // 科幻
    18: '🎭', // 剧情
    27: '👻', // 恐怖
    53: '😱', // 惊悚
    10402: '🎵', // 音乐
    36: '📜', // 历史
    10752: '⚔️', // 战争
    10749: '💑', // 爱情
    80: '🔫', // 西部
  };


  return (
    <div className='flex flex-wrap m-4 justify-between'>
      {genres.map((genre, index) => (
        <span
          key={index}
          className={`inline-block ${
            clickedGenres[index] ? 'bg-red-700' : 'bg-red-500 hover:bg-red-700'
          } text-white rounded px-3 py-1 text-sm font-semibold mx-1 my-1 cursor-pointer`}
          onClick={() => handleGenreClick(index)}
        >
          {genreEmojis[genre.id]} {genre.name}

        </span>
      ))}
    </div>
  );
};

export default Genres;
