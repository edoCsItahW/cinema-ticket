import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import FetchMovieDetails from '../API/GetMovieDetails';
import SeatPlan from '../components/SeatPlan';
import FormatDate from '../utils/formatDate';
import FormatRuntime from '../utils/formatRuntime';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  const API_KEY = process.env.REACT_APP_API_KEY || '';

  useEffect(() => {
    const fetchData = async () => {
      const movieData = await FetchMovieDetails(id, API_KEY);
      setMovie(movieData);
    };

    fetchData();
  }, [id, API_KEY]);

  if (!movie) {
    return <div>加载中...</div>;
  }

  return (
      <div>
        <div className='container mx-auto px-4 py-8'>
          <div className='max-w-5xl mx-auto'>
            <div className='flex flex-wrap justify-center items-start'>
              <div className='w-full md:w-1/2 lg:w-1/3 flex justify-center mb-8 md:mb-0'>
                <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className='w-full h-auto rounded'
                />
              </div>
              <div className='w-full md:w-1/2 lg:w-2/3 px-6 text-left'>
                <h2 className='text-3xl font-semibold'>{movie.title}</h2>
                <p className='text-gray-800 mt-2 text-justify text-sm md:text-sm lg:text-base'>
                  {movie.overview}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>类型:</b>{' '}
                  {movie.genres.map((genre) => genre.name).join(', ')}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>标语:</b> {movie.tagline}
                </p>
                <p className='text-gray-800 mt-1 text-sm md:text-sm lg:text-base'>
                  <b>时长:</b> {FormatRuntime(movie.runtime)}
                </p>
                <p className='text-gray-800 mt-1 text-sm md:text-sm lg:text-base'>
                  <b>评分:</b> {movie.vote_average.toFixed(1)}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>上映日期:</b> {FormatDate(movie.release_date)}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>制作公司:</b>{' '}
                  {movie.production_companies
                      .map((company) => company.name)
                      .join(', ')}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>制作国家:</b>{' '}
                  {movie.production_countries
                      .map((country) => country.name)
                      .join(', ')}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>语言:</b>{' '}
                  {movie.spoken_languages
                      .map((lang) => lang.english_name)
                      .join(', ')}
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>预算:</b> {movie.budget.toLocaleString()}$
                </p>
                <p className='text-gray-800 mt-2 text-sm md:text-sm lg:text-base'>
                  <b>票房:</b> {movie.revenue.toLocaleString()}$
                </p>
                <a
                    className='text-blue-500 mt-2 block'
                    href={movie.homepage}
                    target='_blank'
                    rel='noopener noreferrer'
                >
                  访问官方网站
                </a>
              </div>
            </div>
          </div>
        </div>
        <SeatPlan movie={movie} />
      </div>
  );
};

export default MovieDetails;
