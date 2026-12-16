import React from 'react';
import Header from './components/Header';
import Loader from './components/Loader';
import Home from './pages/Home';

const App: React.FC = () => (
    <>
        <a className="skip" href="#about">Skip to content</a>
        <Loader />
        <Header />
        <Home />
    </>
);

export default App;
