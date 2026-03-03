import React, { useEffect, useState } from 'react';
import './Splash.css';

function Splash({ onFinish }) {
    const [phase, setPhase] = useState('initial');

    useEffect(() => {
        // Phase 1: Logo enters and scales
        const timer1 = setTimeout(() => setPhase('animating'), 100);

        // Phase 2: Start fading out the entire screen
        const timer2 = setTimeout(() => setPhase('fading'), 4200);

        // Phase 3: Remove from DOM
        const timer3 = setTimeout(() => {
            onFinish();
        }, 5000);

        return () => {
            clearTimeout(timer1);
            clearTimeout(timer2);
            clearTimeout(timer3);
        };
    }, [onFinish]);

    return (
        <div className={`splash ${phase === 'fading' ? 'splash--fade' : ''}`}>
            <div className="splash__container">
                <div className={`splash__logo ${phase === 'animating' ? 'splash__logo--active' : ''}`}>
                    <span className="splash__letter">C</span>
                    <span className="splash__text">INIFLIX</span>
                </div>
            </div>
            <div className="splash__vignette"></div>
        </div>
    );
}

export default Splash;
