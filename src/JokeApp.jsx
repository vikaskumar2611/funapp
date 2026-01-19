import { useState, useEffect } from 'react';

function JokeApp() {
    const [joke, setJoke] = useState("");
    const [delivery, setDelivery] = useState("");
    const [showDelivery, setShowDelivery] = useState(false);
    const [type, setType] = useState("Any");
    const [loading, setLoading] = useState(false);

    const categories = [
        { name: 'Pun', emoji: '🎭', color: 'bg-[#c45c52]' },
        { name: 'Dark', emoji: '🌑', color: 'bg-[#4a5568]' },
        { name: 'Misc', emoji: '🎲', color: 'bg-[#8b7355]' },
        { name: 'Programming', emoji: '💻', color: 'bg-[#5d8a8a]' },
        { name: 'Christmas', emoji: '🎄', color: 'bg-[#6b8f71]' },
        { name: 'Spooky', emoji: '👻', color: 'bg-[#7c6b8a]' },
    ];

    async function changeJoke(category = type) {
        setLoading(true);
        setShowDelivery(false);
        try {
            const data = await fetch(`https://v2.jokeapi.dev/joke/${category}`);
            const finalData = await data.json();
            if (finalData.type === 'single') {
                setJoke(finalData.joke);
                setDelivery("");
            } else {
                setJoke(finalData.setup);
                setDelivery(finalData.delivery);
            }
        } catch (err) {
            setJoke("Oops! Failed to fetch a joke. Try again!");
            setDelivery("");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => { changeJoke(); }, []);

    useEffect(() => {
        if (showDelivery) {
            const timer = setTimeout(() => setShowDelivery(false), 5000);
            return () => clearTimeout(timer);
        }
    }, [showDelivery]);

    const currentCategory = categories.find(c => c.name === type);

    return (
        <div className="min-h-screen bg-[#1a1d23] p-4 md:p-6 lg:p-8">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-12 gap-4 md:gap-5 auto-rows-[minmax(80px,auto)]">

                    {/* Header */}
                    <div className="col-span-12 bg-[#232830] rounded-2xl border border-[#2e343d] p-6 md:p-8">
                        <div className="text-center">
                            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#f5f0eb] tracking-tight">
                                Joke Generator
                                <span className="ml-3">😂</span>
                            </h1>
                            <p className="text-[#7a8190] mt-2 text-sm md:text-base">
                                Discover hilarious jokes across multiple categories
                            </p>
                        </div>
                    </div>

                    {/* Main Joke Card */}
                    <div className="col-span-12 lg:col-span-8 row-span-2 bg-[#232830] rounded-2xl border border-[#2e343d] p-6 md:p-8 flex flex-col">

                        {/* Category Badge */}
                        <div className="flex items-center justify-center mb-6">
                            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${currentCategory?.color || 'bg-[#c45c52]'}`}>
                                <span>{currentCategory?.emoji || '🍂'}</span>
                                <span className="text-white font-medium text-sm">{type}</span>
                            </div>
                        </div>

                        {/* Joke Content */}
                        <div className="flex-1 flex flex-col justify-center">
                            {loading ? (
                                <div className="flex items-center justify-center py-12">
                                    <div className="w-12 h-12 border-3 border-[#2e343d] border-t-[#d4736a] rounded-full animate-spin"></div>
                                </div>
                            ) : (
                                <>
                                    <p className="text-[#f5f0eb] text-xl md:text-2xl lg:text-3xl leading-relaxed font-medium text-center">
                                        "{joke}"
                                    </p>

                                    {delivery && (
                                        <div className="mt-8 text-center">
                                            {!showDelivery ? (
                                                <button
                                                    onClick={() => setShowDelivery(true)}
                                                    className="inline-flex items-center gap-2 bg-[#c45c52] hover:bg-[#b54d43] text-white px-6 py-3 rounded-full font-semibold transition-colors"
                                                >
                                                    <span>🤔</span>
                                                    <span>Wonder Why!</span>
                                                </button>
                                            ) : (
                                                <div className="bg-[#2a3a38] border border-[#5d8a8a]/40 p-6 rounded-xl">
                                                    <p className="text-[#8fc0b8] text-lg md:text-xl font-medium">
                                                        😄 {delivery}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* New Joke Button */}
                        <div className="mt-6 flex justify-center">
                            <button
                                onClick={() => changeJoke()}
                                disabled={loading}
                                className="flex items-center gap-3 bg-[#f5f0eb] hover:bg-white text-[#1a1d23] px-8 py-4 rounded-xl font-bold text-lg transition-colors disabled:opacity-50"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                </svg>
                                Get New Joke
                            </button>
                        </div>
                    </div>

                    {/* Quick Pick */}
                    <div className="col-span-12 lg:col-span-4 row-span-2 bg-[#232830] rounded-2xl border border-[#2e343d] p-5 flex flex-col">
                        <h2 className="text-lg font-bold text-[#f5f0eb] mb-4 flex items-center gap-2">
                            <span className="w-8 h-8 bg-[#c45c52] rounded-lg flex items-center justify-center text-white text-sm">⚡</span>
                            Quick Pick
                        </h2>

                        <div className="grid grid-cols-2 gap-3 flex-1">
                            {categories.map((category) => (
                                <button
                                    key={category.name}
                                    onClick={() => {
                                        setType(category.name);
                                        changeJoke(category.name);
                                    }}
                                    disabled={loading}
                                    className={`
                                        p-4 rounded-xl font-medium transition-all
                                        ${type === category.name
                                        ? `${category.color} text-white`
                                        : 'bg-[#2a2f38] hover:bg-[#323842] text-[#9ca3af]'
                                    }
                                    `}
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <span className="text-2xl">{category.emoji}</span>
                                        <span className="text-xs">{category.name}</span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Info Cards */}
                    <div className="col-span-12 md:col-span-6 bg-[#2d2a25] rounded-2xl border border-[#3d3830] p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 bg-[#8b7355] rounded-lg flex items-center justify-center">
                                <span className="text-xl">💡</span>
                            </div>
                            <div>
                                <h3 className="text-[#e8ddd0] font-bold mb-0.5">Pro Tip</h3>
                                <p className="text-[#9a8e7f] text-sm">
                                    Click categories for quick access to different joke types!
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 md:col-span-6 bg-[#252d2d] rounded-2xl border border-[#344040] p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 bg-[#5d8a8a] rounded-lg flex items-center justify-center">
                                <span className="text-xl">🔗</span>
                            </div>
                            <div>
                                <h3 className="text-[#d0e0dc] font-bold mb-0.5">Powered by JokeAPI</h3>
                                <p className="text-[#7f9a95] text-sm">
                                    Fresh jokes from a constantly updated database!
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="col-span-12 text-center py-4">
                        <p className="text-[#4a5060] text-sm">
                            Built with ❤️ by <span className="text-[#d4736a]">Vikas</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default JokeApp;

/*
import {useState,useEffect} from 'react';

function App() {
    const [joke,setJoke] = useState("");
    const [delivery,setDelivery] = useState("");
    const [showDelivery,setShowDelivery] = useState(false);
    const [type,setType] = useState("Any");

    text

    async function changeJoke() {
        try {
            const data = await fetch(`https://v2.jokeapi.dev/joke/${type}`);
            const finalData = await data.json();
            {
                console.log(finalData);
            }
            if (finalData.type === 'single') {
                setJoke(finalData.joke);
                setDelivery("");
            } else {
                setJoke(finalData.setup);
                setDelivery(finalData.delivery);
            }
        }
        catch (err){
            console.error("there is some error:",err);
        }
    }
    useEffect(() => {
        changeJoke()
    },[])

    useEffect(() => {
        if(showDelivery){
            setTimeout(() => {setShowDelivery(false)},5000);

        }
    },[showDelivery])

    return (
        <>
            <div className="flex flex-col gap-5 bg-blue-400 items-center m-5">
                <div className="m-4 bg-cyan-50 p-5 rounded-3xl">
                    <p>{joke}</p>
                </div>
                <br/>

                text

                {delivery && !showDelivery && <div className=" bg-cyan-50 p-5 rounded-3xl"> <button onClick={() => {setShowDelivery(true)}}>wonder why?</button> </div>}
                {showDelivery && <p>{delivery}</p>}

                <br/>
                <div className="flex gap-5 m-2 bg-cyan-50 p-5 rounded-3xl">
                    <button onClick={() => {setType('Pun');changeJoke()}}>Pun</button>
                    <button onClick={() => {setType('Dark');changeJoke()}}>Dark</button>
                    <button onClick={() => {setType('Misc');changeJoke()}}>Misc</button>
                    <button onClick={() => {setType('Programming');changeJoke()}}>Programming</button>
                    <button onClick={() => {setType('Christmas');changeJoke()}}>Christmas</button>
                    <button onClick={() => {setType('Spooky');changeJoke()}}>Spooky</button>
                </div>
            </div>
        </>

    )
}

export default App;

 */