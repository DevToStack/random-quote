import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faQuoteLeft } from '@fortawesome/free-solid-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons';


const QUOTES = [
    { text: "The best way to predict the future is to invent it.", author: 'Alan Kay' },
    { text: "Simplicity is the soul of efficiency.", author: 'Austin Freeman' },
    { text: "Code is like humor. When you have to explain it, it’s bad.", author: 'Cory House' },
    { text: "First, solve the problem. Then, write the code.", author: 'John Johnson' },
    { text: "Programs must be written for people to read, and only incidentally for machines to execute.", author: 'Harold Abelson' },
    { text: "Experience is the name everyone gives to their mistakes.", author: 'Oscar Wilde' },
    { text: "The only way to learn a new programming language is by writing programs in it.", author: 'Dennis Ritchie' },
    { text: "Simplicity is the ultimate sophistication.", author: 'Leonardo da Vinci' },
    { text: "Make it work, make it right, make it fast.", author: 'Kent Beck' },
    { text: "Don't comment bad code — rewrite it.", author: 'Brian Kernighan' }
];

const COLORS = [
    '#e74c3c', '#3498db', '#27ae60', '#f1c40f', '#9b59b6',
    '#1abc9c', '#e67e22', '#2ecc71', '#e84393', '#34495e'
];

export default function RandomQuoteMachine() {
    const [quote, setQuote] = useState({ text: '', author: '' });
    const [bgColor, setBgColor] = useState('#e74c3c');
    const [fade, setFade] = useState(false); // for fade-in
    const [buttonBg, setButtonBg] = useState(bgColor);

    useEffect(() => {
        setButtonBg(bgColor);
    }, [bgColor]);
    useEffect(() => {
        pickRandom();
    }, []);

    function getRandomColor() {
        return COLORS[Math.floor(Math.random() * COLORS.length)];
    }
    // Increase brightness of a hex color by percent (0-100)
    function lightenColor(hex, percent) {
        const num = parseInt(hex.replace('#', ''), 16);
        const r = Math.min(255, (num >> 16) + (255 * (percent / 100)));
        const g = Math.min(255, ((num >> 8) & 0x00FF) + (255 * (percent / 100)));
        const b = Math.min(255, (num & 0x0000FF) + (255 * (percent / 100)));
        return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
    }

    function pickRandom() {
        setFade(false); // start fade out
        setTimeout(() => {
            const nextQuote = QUOTES[Math.floor(Math.random() * QUOTES.length)];
            let nextBg = getRandomColor();
            // ensure new color is not same as previous
            while (nextBg === bgColor) {
                nextBg = getRandomColor();
            }

            setQuote(nextQuote);
            setBgColor(nextBg);
            setFade(true); // fade in new quote
        }, 300); // fade-out duration
    }

    return (
        <div
            className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500`}
            style={{ backgroundColor: bgColor }}
        >
            <div
                id="quote-box"
                className={`max-w-xl w-full p-8 rounded-2xl shadow-lg text-center transition-colors duration-500`}
                style={{ backgroundColor: 'white', color: bgColor }}
            >
                <div
                    className={`flex flex-col p-1 transition-opacity duration-500 ${fade ? 'opacity-100' : 'opacity-0'}`}
                >
                    <div className="p-4 text-center text-3xl relative">
                        <p>
                            <span className="text-4xl align-text-top mr-2">
                                <FontAwesomeIcon icon={faQuoteLeft} />
                            </span>
                            {quote.text}
                        </p>
                    </div>



                    <p id="author" className="mt-4 text-right" style={{ color: lightenColor(bgColor, 10) }}>— {quote.author}</p>
                </div>

                <div className="mt-6 flex justify-between items-center">
                    {/* New Quote Button */}
                    {/* New Quote Button */}
                    <button
                        id="new-quote"
                        onClick={pickRandom}
                        className="px-4 py-2 rounded-lg text-white font-semibold transition-colors duration-200"
                        style={{ backgroundColor: bgColor }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = lightenColor(bgColor, 20)}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = bgColor}
                    >
                        New Quote
                    </button>

                    {/* Twitter Button */}
                    <a
                        id="tweet-quote"
                        href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote.text}" — ${quote.author}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg flex items-center justify-center transition-colors duration-200"
                        style={{ backgroundColor: bgColor }}
                        onMouseEnter={e => e.currentTarget.style.backgroundColor = lightenColor(bgColor, 20)}
                        onMouseLeave={e => e.currentTarget.style.backgroundColor = bgColor}
                    >
                        <FontAwesomeIcon icon={faTwitter} className="text-white w-5 h-5" />
                    </a>

                </div>


            </div>
            <p className='text-white mt-4'>by rabi</p>
        </div>
    );
}
