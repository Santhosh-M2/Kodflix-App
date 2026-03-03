import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import requests from '../api/requests';
import './Banner.css';

function Banner({ movie: selectedMovie, showToast, onMovieClick }) {
    const [randomMovie, setRandomMovie] = useState([]);

    useEffect(() => {
        async function fetchData() {
            try {
                const request = await axios.get(requests.fetchNetflixOriginals);
                const results = request.data.results;
                setRandomMovie(
                    results[Math.floor(Math.random() * (results.length - 1))]
                );
            } catch (error) {
                console.error("Error fetching random movie", error);
            }
        }
        if (!selectedMovie) {
            fetchData();
        }
    }, [selectedMovie]);

    const movie = selectedMovie || randomMovie;

    function truncate(str, n) {
        return str?.length > n ? str.substr(0, n - 1) + "..." : str;
    }

    return (
        <header className="banner"
            style={{
                backgroundSize: "cover",
                backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
            }}
        >
            <div className="banner__contents">
                <h1 className="banner__title">
                    {movie?.title || movie?.name || movie?.original_name}
                </h1>

                <div className="banner__metadata">
                    <span className="banner__rating">IMDb 8.8/10</span>
                    <span className="banner__streams">2B+ Streams</span>
                </div>

                <div className="banner__buttons">
                    <button className="banner__button banner__button--play" onClick={() => onMovieClick(selectedMovie || randomMovie)}>Play</button>
                    <button className="banner__button banner__button--mylist" onClick={() => showToast(`${(selectedMovie || randomMovie)?.title || (selectedMovie || randomMovie)?.name} added to My List!`)}>My List</button>
                </div>

                <div className="banner__description">
                    {truncate(movie?.overview, 150)}
                </div>
            </div>

            <div className="banner--fadeBottom" />
        </header>
    );
}

export default Banner;
