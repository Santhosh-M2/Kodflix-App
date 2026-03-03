import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import './Row.css';

const base_url = "https://image.tmdb.org/t/p/original/";

function Row({ title, fetchUrl, isLargeRow, onMovieClick, showToast }) {
    const [movies, setMovies] = useState([]);

    useEffect(() => {
        async function fetchData() {
            const request = await axios.get(fetchUrl);
            setMovies(request.data.results);
            return request;
        }
        fetchData();
    }, [fetchUrl]);

    function truncate(str, n) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <div className="row">
            <h2 className="row__title">{title}</h2>

            <div className="row__posters">
                {movies.map(movie => (
                    ((isLargeRow && movie.poster_path) || (!isLargeRow && movie.backdrop_path)) && (
                        <div
                            key={movie.id}
                            className={`row__posterWrapper ${isLargeRow && "row__posterWrapperLarge"}`}
                            onClick={() => onMovieClick && onMovieClick(movie)}
                        >
                            <img
                                mirror="true"
                                className={`row__poster ${isLargeRow && "row__posterLarge"}`}
                                src={`${base_url}${isLargeRow ? movie.poster_path : movie.backdrop_path}`}
                                alt={movie.name}
                            />
                            <div className="row__posterOverlay">
                                <div className="row__posterContent">
                                    <h4 className="row__posterHeadline">
                                        {movie?.title || movie?.name || movie?.original_name}
                                    </h4>
                                    <p className="row__posterDesc">
                                        {truncate(movie?.overview, 80)}
                                    </p>
                                    <div className="row__posterActions">
                                        <button className="row__actionBtn row__actionBtn--play" onClick={(e) => { e.stopPropagation(); showToast(`Starting ${movie.title || movie.name}`); }}>Watch Now</button>
                                        <button className="row__actionBtn row__actionBtn--add" onClick={(e) => { e.stopPropagation(); showToast(`${movie.title || movie.name} added to My List!`); }}>+</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )
                ))}
            </div>
        </div>
    );
}

export default Row;
