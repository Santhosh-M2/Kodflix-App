import React, { useState } from 'react';
import './App.css';
import Row from './components/Row';
import requests from './api/requests';
import Banner from './components/Banner';
import Nav from './components/Nav';
import Sidebar from './components/Sidebar';
import Toast from './components/Toast';
import Splash from './components/Splash';
import VideoModal from './components/VideoModal';

function App() {
  const [isIntroFinished, setIsIntroFinished] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [videoModalMovie, setVideoModalMovie] = useState(null);
  const [showMyList, setShowMyList] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState({ message: '', visible: false });

  const showToast = (message) => {
    setToast({ message, visible: true });
  };

  const handleMovieSelect = (movie) => {
    setVideoModalMovie(movie);
    setShowMyList(false);
    setIsSearchOpen(false);
  };

  const toggleMyList = (val) => {
    setShowMyList(val);
  };

  const scrollToSection = (offset) => {
    setShowMyList(false);
    // Restoration of click-to-scroll navigation
    window.scrollTo({ top: offset, behavior: 'smooth' });
    showToast("Navigating to section...");
  };

  return (
    <div className="app">
      {!isIntroFinished && <Splash onFinish={() => setIsIntroFinished(true)} />}

      {isIntroFinished && (
        <>
          <Sidebar
            onHomeClick={() => toggleMyList(false)}
            onMyListClick={() => toggleMyList(true)}
            onShowsClick={() => scrollToSection(1200)}
            onMoviesClick={() => scrollToSection(2000)}
            onTrendingClick={() => scrollToSection(800)}
            onSearchClick={() => setIsSearchOpen(true)}
            showToast={showToast}
          />
          <Nav
            onMyListClick={() => toggleMyList(true)}
            onHomeClick={() => toggleMyList(false)}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
            showToast={showToast}
          />

          {!showMyList ? (
            <>
              <Banner movie={selectedMovie} showToast={showToast} onMovieClick={handleMovieSelect} />
              <Row
                title="CINIFLIX ORIGINALS"
                fetchUrl={requests.fetchNetflixOriginals}
                isLargeRow
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <div id="trending">
                <Row
                  title="Trending Now"
                  fetchUrl={requests.fetchTrending}
                  onMovieClick={handleMovieSelect}
                  showToast={showToast}
                />
              </div>
              <Row
                title="Top Rated"
                fetchUrl={requests.fetchTopRated}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <div id="action">
                <Row
                  title="Action Movies"
                  fetchUrl={requests.fetchActionMovies}
                  onMovieClick={handleMovieSelect}
                  showToast={showToast}
                />
              </div>
              <Row
                title="Comedy Movies"
                fetchUrl={requests.fetchComedyMovies}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <Row
                title="Horror Movies"
                fetchUrl={requests.fetchHorrorMovies}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <Row
                title="Romance Movies"
                fetchUrl={requests.fetchRomanceMovies}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <Row
                title="Documentaries"
                fetchUrl={requests.fetchDocumentaries}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
            </>
          ) : (
            <div className="app__myList">
              <h1 className="app__myListTitle">My List</h1>
              <Row
                title="Your Favourites"
                fetchUrl={requests.fetchNetflixOriginals}
                isLargeRow
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <Row
                title="Watch Later"
                fetchUrl={requests.fetchTrending}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
              <Row
                title="Top Rated Picks"
                fetchUrl={requests.fetchTopRated}
                onMovieClick={handleMovieSelect}
                showToast={showToast}
              />
            </div>
          )}

          <Toast
            message={toast.message}
            visible={toast.visible}
            onClose={() => setToast({ ...toast, visible: false })}
          />

          {videoModalMovie && (
            <VideoModal
              movie={videoModalMovie}
              onClose={() => setVideoModalMovie(null)}
            />
          )}
        </>
      )}
    </div>
  );
}

export default App;
