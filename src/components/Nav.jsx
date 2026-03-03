import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import requests from '../api/requests';
import './Nav.css';

function Nav({ onMyListClick, onHomeClick, isSearchOpen, setIsSearchOpen, showToast }) {
    const [show, handleShow] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                handleShow(true);
            } else {
                handleShow(false);
            }
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Search Filtering Logic using real TMDB search
    useEffect(() => {
        if (searchTerm.length > 0) {
            const fetchSearch = async () => {
                try {
                    const req = await axios.get(requests.searchMovies(searchTerm));
                    setSearchResults(req.data.results.filter(m => m.backdrop_path || m.poster_path));
                } catch (error) {
                    console.error("Search error:", error);
                }
            };
            const delayDebounceFn = setTimeout(() => {
                fetchSearch();
            }, 300);
            return () => clearTimeout(delayDebounceFn);
        } else {
            setSearchResults([]);
        }
    }, [searchTerm]);

    const handleKeyClick = (key) => {
        if (key === "SPACE") setSearchTerm(prev => prev + " ");
        else if (key === "DELETE") setSearchTerm(prev => prev.slice(0, -1));
        else if (key === "SEARCH") {
            if (searchTerm) {
                showToast("Searching for: " + searchTerm);
            } else {
                showToast("Please type something to search");
            }
        }
        else setSearchTerm(prev => prev + key);
    };

    return (
        <div className={`nav ${show && "nav__black"}`}>
            <div className="nav__left">
                <div className="nav__logo" onClick={onHomeClick}>
                    <span className="nav__logoText">CINIFLIX</span>
                </div>
                <ul className="nav__links">
                    <li onClick={onHomeClick}>Home</li>
                    <li onClick={() => showToast("Shows section coming soon")}>Shows</li>
                    <li onClick={() => showToast("Movies section coming soon")}>Movies</li>
                    <li className="nav__pill" onClick={onMyListClick}>My List</li>
                </ul>
            </div>
            <div className="nav__right">
                <div className="nav__searchToggle" onClick={() => setIsSearchOpen(true)}>
                    <svg className="nav__searchIcon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </div>

                <div className="nav__profile">
                    <img className="nav__avatar" src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="Avatar" onClick={() => setIsProfileOpen(!isProfileOpen)} />
                    {isProfileOpen && (
                        <div className="nav__profileDropdown">
                            <ul className="nav__profileList">
                                <li onClick={() => setIsProfileOpen(false)}>Account</li>
                                <li onClick={() => setIsProfileOpen(false)}>Help Center</li>
                                <li className="nav__profileLogout" onClick={() => { setIsProfileOpen(false); showToast("You have been signed out safely."); }}>Sign out</li>
                            </ul>
                        </div>
                    )}
                </div>
            </div>

            {isSearchOpen && (
                <div className="searchOverlay">
                    <div className="searchOverlay__close" onClick={() => setIsSearchOpen(false)}>✕</div>
                    <div className="searchOverlay__container">
                        <div className="searchOverlay__left">
                            <h1 className="searchOverlay__title">Search</h1>

                            {/* NEW TEXT BOX REPLACING MIC */}
                            <div className="searchOverlay__inputContainer">
                                <input
                                    type="text"
                                    className="searchOverlay__input"
                                    placeholder="Type movie name..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    autoFocus
                                />
                            </div>

                            <div className="searchOverlay__keyboard">
                                <div className="searchOverlay__keys">
                                    {["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"].map(key => (
                                        <div key={key} className="searchKey" onClick={() => handleKeyClick(key)}>{key}</div>
                                    ))}
                                    <div className="searchKey searchKey--wide" onClick={() => handleKeyClick("SPACE")}>SPACE</div>
                                    <div className="searchKey searchKey--wide" onClick={() => handleKeyClick("DELETE")}>DELETE</div>
                                    <div className="searchKey searchKey--search" onClick={() => handleKeyClick("SEARCH")}>SEARCH</div>
                                </div>
                            </div>
                        </div>

                        <div className="searchOverlay__right">
                            <h2 className="searchOverlay__suggestTitle">
                                {searchTerm ? `Showing results for "${searchTerm}"` : "Popular Searches 🔥"}
                            </h2>
                            <div className="searchOverlay__resultsGrid">
                                {(searchResults.length > 0 ? searchResults : [
                                    { id: 1, title: "Stranger Things", backdrop_path: "/56v2Kj0sLzN1m3Ua9DzbS9m6uYv.jpg" },
                                    { id: 2, title: "Money Heist", backdrop_path: "/su9B44A7KEI7q79YVj2v9S79YVj.jpg" },
                                    { id: 3, title: "Wednesday", backdrop_path: "/iH90p9p76pXp9pX9pX9pX.jpg" },
                                    { id: 4, title: "Scream", backdrop_path: "/iH90p9p76pXp9pX9pX9pX.jpg" },
                                ]).map(movie => (
                                    <div key={movie.id} className="searchResultCard" onClick={() => { setIsSearchOpen(false); showToast(`Opening ${movie.title || movie.name}`); }}>
                                        <div className="searchResultCard__img"
                                            style={{ backgroundImage: `url(https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path || ""})` }}>
                                        </div>
                                        <p>{movie.title || movie.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Nav;
