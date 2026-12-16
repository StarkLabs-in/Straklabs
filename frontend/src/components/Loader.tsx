import './Loader.css';

export default function Loader() {
    return (
        <div className="reactor-loader" aria-hidden="true">
            <svg viewBox="-100 -100 200 200" fill="none">
                <circle r="96" stroke="currentColor" opacity=".25" />
                <circle r="90" stroke="currentColor" strokeWidth="5" pathLength="120" strokeDasharray="1 3" />
                <g className="reactor-rotor">
                    <circle r="82" stroke="var(--gold)" strokeWidth="2" pathLength="120" strokeDasharray="14 6" />
                    <circle r="75" stroke="currentColor" strokeWidth="5" pathLength="120" strokeDasharray="27 3" />
                </g>
                <image href="/reactor.svg" x="-69" y="-69" width="138" height="138" />
            </svg>
            <span>Initializing arc reactor</span>
        </div>
    );
}
