import React from 'react';
import Header from './components/Header';
import Home from './pages/Home';

const App: React.FC = () => (
    <>
        <a className="skip" href="#about">Skip to content</a>
        <Header />
        <Home />
    </>
);

export default App;
