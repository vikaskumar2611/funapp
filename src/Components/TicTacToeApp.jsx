import React, { useState, useEffect } from 'react';

function TicTacToeApp() {
    const [keys, setKeys] = useState(Array(9).fill(null));
    const [currentPlayerX, setCurrentPlayerX] = useState(true);
    const [winner, setWinner] = useState(null);
    const [winningLine, setWinningLine] = useState([]);
    const [isDraw, setIsDraw] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 });

    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    // Track mouse for interactive gradient
    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth) * 100,
                y: (e.clientY / window.innerHeight) * 100
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const checkWinner = (temp) => {
        for (let curr of winPatterns) {
            if (temp[curr[0]] !== null &&
                temp[curr[0]] === temp[curr[1]] &&
                temp[curr[1]] === temp[curr[2]]) {
                setWinner(temp[curr[0]]);
                setWinningLine(curr);
                return true;
            }
        }
        return false;
    };

    const reset = () => {
        setKeys(Array(9).fill(null));
        setCurrentPlayerX(true);
        setWinner(null);
        setWinningLine([]);
        setIsDraw(false);
    };

    const handleClick = (index) => {
        if (winner !== null || keys[index] !== null) return;

        const temp = [...keys];
        temp[index] = currentPlayerX ? 'X' : 'O';
        setKeys(temp);
        setCurrentPlayerX(prev => !prev);

        const hasWinner = checkWinner(temp);

        if (!hasWinner && temp.every(cell => cell !== null)) {
            setIsDraw(true);
            setTimeout(reset, 2000);
        }
    };

    const getCellStyle = (index) => {
        const isWinningCell = winningLine.includes(index);
        const value = keys[index];

        let baseStyle = `
            h-24 w-24 
            text-5xl font-bold 
            flex items-center justify-center 
            rounded-xl 
            transition-all duration-300 
            transform hover:scale-105
            border-2 border-white/20
        `;

        if (isWinningCell) {
            baseStyle += ' bg-gradient-to-br from-green-400 to-emerald-500 animate-pulse shadow-lg shadow-green-500/50';
        } else if (value === null) {
            baseStyle += ' bg-white/10 backdrop-blur-md hover:bg-white/20 cursor-pointer hover:shadow-lg hover:shadow-purple-500/20';
        } else {
            baseStyle += ' bg-white/10 backdrop-blur-md';
        }

        return baseStyle;
    };

    const getSymbolStyle = (value) => {
        if (value === 'X') return 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]';
        if (value === 'O') return 'text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.8)]';
        return '';
    };

    // Floating particles data
    const particles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        size: Math.random() * 10 + 5,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 10
    }));

    return (
        <div
            className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4"
            style={{
                background: `
                    radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(124, 58, 237, 0.5) 0%, transparent 50%),
                    radial-gradient(circle at ${100 - mousePosition.x}% ${100 - mousePosition.y}%, rgba(236, 72, 153, 0.5) 0%, transparent 50%),
                    radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.3) 0%, transparent 50%),
                    linear-gradient(135deg, #0f0f23 0%, #1a1a3e 50%, #0f0f23 100%)
                `
            }}
        >
            {/* Animated Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((particle) => (
                    <div
                        key={particle.id}
                        className="absolute rounded-full bg-white/20 animate-float"
                        style={{
                            width: particle.size,
                            height: particle.size,
                            left: `${particle.left}%`,
                            animationDelay: `${particle.delay}s`,
                            animationDuration: `${particle.duration}s`
                        }}
                    />
                ))}
            </div>

            {/* Animated Grid Lines Background */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-10">
                <div className="absolute inset-0"
                     style={{
                         backgroundImage: `
                            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                        `,
                         backgroundSize: '50px 50px',
                         animation: 'gridMove 20s linear infinite'
                     }}
                />
            </div>

            {/* Glowing Orbs */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-cyan-500/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 mb-8 drop-shadow-2xl animate-pulse relative z-10">
                Tic Tac Toe
            </h1>

            {/* Status Display */}
            <div className="mb-6 h-16 flex items-center justify-center relative z-10">
                {winner ? (
                    <div className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-6 py-3 rounded-full text-xl font-bold animate-bounce shadow-lg shadow-green-500/50">
                         {winner} Wins!
                    </div>
                ) : isDraw ? (
                    <div className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-full text-xl font-bold shadow-lg shadow-yellow-500/50">
                        🤝 It's a Draw! 🤝
                    </div>
                ) : (
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full shadow-lg flex items-center gap-3">
                        <span className="text-white/80 font-medium">Current Turn:</span>
                        <span className={`text-3xl font-bold ${currentPlayerX ? 'text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]' : 'text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.8)]'}`}>
                            {currentPlayerX ? 'X' : 'O'}
                        </span>
                    </div>
                )}
            </div>

            {/* Game Board */}
            <div className="relative z-10 bg-white/5 backdrop-blur-lg p-5 rounded-3xl shadow-2xl border border-white/10">
                <div className="grid grid-cols-3 gap-3">
                    {keys.map((curr, index) => (
                        <button
                            onClick={() => handleClick(index)}
                            key={index}
                            className={getCellStyle(index)}
                            disabled={winner !== null || curr !== null}
                        >
                            <span className={`${getSymbolStyle(curr)} transition-all duration-300`}>
                                {curr}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Reset Button */}
            <button
                onClick={reset}
                className="mt-8 relative z-10 group px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-lg rounded-full shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/50 transform hover:scale-105 transition-all duration-300 active:scale-95 overflow-hidden"
            >
                <span className="relative z-10">🔄 New Game</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            {/* Player Legend */}
            <div className="mt-6 flex gap-6 relative z-10">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                    <span className="text-2xl font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">X</span>
                    <span className="text-white/80">Player 1</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full">
                    <span className="text-2xl font-bold text-pink-400 drop-shadow-[0_0_10px_rgba(244,114,182,0.8)]">O</span>
                    <span className="text-white/80">Player 2</span>
                </div>
            </div>

            {/* CSS Animations */}
            <style>{`
                @keyframes float {
                    0%, 100% {
                        transform: translateY(100vh) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100vh) rotate(720deg);
                        opacity: 0;
                    }
                }
                
                @keyframes gridMove {
                    0% {
                        transform: translate(0, 0);
                    }
                    100% {
                        transform: translate(50px, 50px);
                    }
                }
                
                .animate-float {
                    animation: float linear infinite;
                }
            `}</style>
        </div>
    );
}

export default TicTacToeApp;