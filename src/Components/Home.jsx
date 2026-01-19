import React from 'react';
import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="min-h-screen bg-neutral-100 p-4 sm:p-6 lg:p-8">
            <div className="
                max-w-5xl mx-auto
                grid gap-4 sm:gap-5
                grid-cols-1 sm:grid-cols-2 lg:grid-cols-4
            ">

                {/* Hero Title */}
                <div className="
                    bg-neutral-900 rounded-2xl sm:rounded-3xl p-6 sm:p-8
                    flex flex-col justify-between
                    sm:col-span-2 lg:col-span-2 lg:row-span-2
                    h-auto sm:h-auto lg:h-auto
                    overflow-hidden
                ">
                    <div>
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                            Fun Zone
                        </h1>
                        <p className="text-neutral-500 mt-2 sm:mt-4 text-sm sm:text-base">
                            Pick something fun to do.
                        </p>
                    </div>
                    <span className="text-5xl sm:text-6xl lg:text-7xl mt-6 lg:mt-0 self-end">🎯</span>
                </div>

                {/* Joke Card */}
                <Link
                    to="joke"
                    className="
                        bg-yellow-300 rounded-2xl sm:rounded-3xl p-5 sm:p-6
                        flex items-center justify-between
                        hover:bg-yellow-400 active:bg-yellow-500
                        transition-colors group
                        sm:col-span-1 lg:col-span-2
                        overflow-hidden
                    "
                >
                    <div className="min-w-0 flex-1 mr-4">
                        <h2 className="text-xl sm:text-2xl font-bold text-yellow-900 truncate">Joke</h2>
                        <p className="text-yellow-700 text-xs sm:text-sm truncate">Make yourself laugh</p>
                    </div>
                    <span className="text-4xl sm:text-5xl flex-shrink-0 group-hover:rotate-12 transition-transform">
                        😂
                    </span>
                </Link>

                {/* Roast Card */}
                <Link
                    to="roastortoast"
                    className="
                        bg-orange-500 rounded-2xl sm:rounded-3xl p-5 sm:p-6
                        flex items-center justify-between
                        hover:bg-orange-600 active:bg-orange-700
                        transition-colors group
                        sm:col-span-1 lg:col-span-2
                        overflow-hidden
                    "
                >
                    <div className="min-w-0 flex-1 mr-4">
                        <h2 className="text-xl sm:text-2xl font-bold text-white truncate">Roast or Toast</h2>
                        <p className="text-orange-200 text-xs sm:text-sm truncate">Burn or praise</p>
                    </div>
                    <span className="text-4xl sm:text-5xl flex-shrink-0 group-hover:scale-110 transition-transform">
                        🔥
                    </span>
                </Link>

                {/* Would You Rather Card */}
                <Link
                    to="wouldyourather"
                    className="
                        bg-rose-500 rounded-2xl sm:rounded-3xl p-5 sm:p-6
                        flex items-center justify-between
                        hover:bg-rose-600 active:bg-rose-700
                        transition-colors group
                        sm:col-span-1 lg:col-span-2
                        overflow-hidden
                    "
                >
                    <div className="min-w-0 flex-1 mr-4">
                        <h2 className="text-xl sm:text-2xl font-bold text-white truncate">Would You Rather</h2>
                        <p className="text-rose-200 text-xs sm:text-sm truncate">Make tough choices</p>
                    </div>
                    <span className="text-4xl sm:text-5xl flex-shrink-0 group-hover:scale-x-[-1] transition-transform">
                        🤔
                    </span>
                </Link>

                {/* Memory Game Card */}
                <Link
                    to="memorygame"
                    className="
                        bg-gradient-to-br from-amber-400 to-orange-400
                        rounded-2xl sm:rounded-3xl p-5 sm:p-6
                        flex items-center justify-between
                        hover:from-amber-500 hover:to-orange-500
                        active:from-amber-600 active:to-orange-600
                        transition-all group
                        sm:col-span-1 lg:col-span-2
                        overflow-hidden
                        relative
                    "
                >
                    {/* Mini card grid decoration */}
                    <div className="absolute top-2 right-2 opacity-20">
                        <div className="grid grid-cols-3 gap-1">
                            {['🌟', '🫐', '🥝', '🍇', '?', '🍂', '🌽', '🥦', '🫛'].map((emoji, i) => (
                                <span key={i} className="text-xs">{emoji}</span>
                            ))}
                        </div>
                    </div>

                    <div className="min-w-0 flex-1 mr-4">
                        <h2 className="text-xl sm:text-2xl font-bold text-amber-900 truncate">Memory Game</h2>
                        <p className="text-amber-800 text-xs sm:text-sm truncate">Match the pairs</p>
                    </div>
                    <span className="text-4xl sm:text-5xl flex-shrink-0 group-hover:animate-pulse transition-transform">
                        🧩
                    </span>
                </Link>

                {/* Tic Tac Toe Card */}
                <Link
                    to="tictactoe"
                    className="
                        bg-indigo-600 rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8
                        flex flex-col justify-between
                        hover:bg-indigo-700 active:bg-indigo-800
                        transition-colors group
                        sm:col-span-2 lg:col-span-2 lg:row-span-2
                        overflow-hidden
                    "
                >
                    <div className="grid grid-cols-3 gap-1 sm:gap-2 w-16 sm:w-20">
                        {[...'XOXXOXOXO'].map((char, i) => (
                            <span key={i} className="text-indigo-400 text-base sm:text-lg font-bold">
                                {char}
                            </span>
                        ))}
                    </div>
                    <div className="mt-4 lg:mt-0">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white">Tic Tac Toe</h2>
                        <p className="text-indigo-300 text-sm">Classic game</p>
                    </div>
                </Link>

                {/* Coming Soon */}
                <div className="
                    bg-neutral-200 rounded-2xl sm:rounded-3xl p-5 sm:p-6
                    flex items-center justify-center
                    sm:col-span-2 lg:col-span-2
                    overflow-hidden
                ">
                    <p className="text-neutral-400 text-xs sm:text-sm text-center">
                        More games coming soon...
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Home;


/*
import React from 'react';
import {Link} from "react-router-dom";

function Home() {
    return (
        <div>
            <Link to='joke'>
                <button>Joke</button>
            </Link>
            <br/>
            <Link to='roastortoast'>
                <button>roastortoast</button>
            </Link>
            <br/>
            <Link to='tictactoe'>
                <button>tictactoe</button>
            </Link>

        </div>
    );
}

export default Home;

 */