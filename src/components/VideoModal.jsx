import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import './VideoModal.css';

function VideoModal({ movie, onClose }) {
    const [trailerUrl, setTrailerUrl] = useState("");
    const [showVideo, setShowVideo] = useState(false);
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

    useEffect(() => {
        if (movie && showVideo) {
            const fetchTrailer = async () => {
                try {
                    // Try movie first, then tv if no results
                    let url = `/movie/${movie.id}/videos?api_key=${API_KEY}`;
                    let response = await axios.get(url);

                    if (response.data.results.length === 0) {
                        url = `/tv/${movie.id}/videos?api_key=${API_KEY}`;
                        response = await axios.get(url);
                    }

                    const trailer = response.data.results.find(
                        (vid) => vid.type === "Trailer" && vid.site === "YouTube"
                    ) || response.data.results[0];

                    if (trailer) {
                        setTrailerUrl(trailer.key);
                    }
                } catch (error) {
                    console.error("Error fetching trailer:", error);
                }
            };
            fetchTrailer();
        }
    }, [movie, showVideo, API_KEY]);

    if (!movie) return null;

    return (
        <div className="videoModal">
            <div className="videoModal__overlay" onClick={onClose}></div>
            <div className="videoModal__container">
                <button className="videoModal__close" onClick={onClose}>✕</button>

                {!showVideo ? (
                    <div className="videoModal__message">
                        <div className="videoModal__icon">💸</div>
                        <p className="videoModal__text">
                            <strong>Full movie needs full budget 💸</strong><br /><br />
                            Trailer only for now… don’t be angry buddy 😅<br /><br />
                            - Thank you for your cooperation By Developer Santhosh"
                        </p>
                        <button
                            className="videoModal__playBtn"
                            onClick={() => setShowVideo(true)}
                        >
                            Play Now
                        </button>
                    </div>
                ) : (
                    <div className="videoModal__video">
                        {trailerUrl ? (
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${trailerUrl}?autoplay=1`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="videoModal__error">
                                <div className="videoModal__errorText">
                                    <h3>Oops! Trailer not found.</h3>
                                    <p>Even the trailer budget was tight... 😅</p>
                                    <p className="videoModal__fallbackNote">But here is some "Low Budget" entertainment for you!</p>
                                </div>
                                <iframe
                                    width="100%"
                                    height="100%"
                                    src={`https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1`}
                                    title="YouTube video player"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default VideoModal;
