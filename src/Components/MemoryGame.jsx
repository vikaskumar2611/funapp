import React, { useState } from 'react';

function MemoryGame() {
    const [choiceOne, setChoiceOne] = useState(null);
    const [lockBoard, setLockBoard] = useState(false);
    const [completed, setCompleted] = useState(0);
    const [score, setScore] = useState(100);
    const [moves, setMoves] = useState(0);

    const initialCards = [
        { val: '🌟' }, { val: '🫐' }, { val: '🫛' }, { val: '🍂' },
        { val: '🥝' }, { val: '🍇' }, { val: '🥦' }, { val: '🌽' },
    ];

    const shuffleCards = () => {
        const duplicated = [...initialCards, ...initialCards];
        return duplicated
            .sort(() => Math.random() - 0.5)
            .map((card, index) => ({ ...card, id: index, matched: false, flipped: false }));
    };

    const [cards, setCards] = useState(shuffleCards);

    const handleClick = (card) => {
        if (lockBoard) return;
        if (card.matched || card.flipped) return;

        // Flip the clicked card
        setCards(prev => prev.map(c =>
            c.id === card.id ? { ...c, flipped: true } : c
        ));

        if (choiceOne === null) {
            setChoiceOne(card);
            return;
        }

        // Second card clicked - check match
        setMoves(prev => prev + 1);
        setLockBoard(true);

        if (choiceOne.val === card.val) {
            // ✅ Match!
            setCards(prev => prev.map(c =>
                c.id === choiceOne.id || c.id === card.id
                    ? { ...c, matched: true, flipped: true }
                    : c
            ));
            setScore(prev => prev + 10);
            setCompleted(prev => prev + 1);
            setChoiceOne(null);
            setLockBoard(false);
        } else {
            // ❌ No match - flip back after delay
            setTimeout(() => {
                setCards(prev => prev.map(c =>
                    c.id === choiceOne.id || c.id === card.id
                        ? { ...c, flipped: false }
                        : c
                ));
                setScore(prev => Math.max(0, prev - 5));
                setChoiceOne(null);
                setLockBoard(false);
            }, 1000);
        }
    };

    const handleReset = () => {
        setCards(shuffleCards());
        setScore(100);
        setCompleted(0);
        setMoves(0);
        setChoiceOne(null);
        setLockBoard(false);
    };

    const isFlipped = (card) => card.matched || card.flipped;

    return (
        <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 p-6 md:p-10 relative overflow-hidden">

            {/* Decorative Blobs */}
            <div className="absolute top-10 left-10 w-72 h-72 bg-orange-200/40 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl animate-pulse" />

            {/* Header */}
            <div className="text-center mb-8 relative z-10">
                <h1 className="text-4xl md:text-6xl font-black text-stone-800 tracking-tight mb-2">
                    🧩 Memory Match
                </h1>
                <p className="text-stone-500 text-lg font-medium">Find all the matching pairs!</p>
            </div>

            {/* Score Panel */}
            <div className="flex justify-center gap-4 md:gap-6 mb-8 flex-wrap relative z-10">
                {[
                    { label: 'Score', value: score },
                    { label: 'Moves', value: moves },
                    { label: 'Matched', value: `${completed}/8` }
                ].map(stat => (
                    <div key={stat.label} className="bg-white/80 backdrop-blur-sm border-4 border-stone-800 rounded-2xl px-6 py-4 shadow-[4px_4px_0px_0px_#292524] hover:shadow-[6px_6px_0px_0px_#292524] hover:-translate-y-1 transition-all">
                        <span className="block text-xs font-bold text-stone-500 uppercase tracking-widest">{stat.label}</span>
                        <span className="block text-3xl font-black text-stone-800">{stat.value}</span>
                    </div>
                ))}
            </div>

            {/* Game Grid */}
            <div className="flex justify-center mb-8 relative z-10">
                <div className="bg-white/40 backdrop-blur-md p-4 md:p-6 rounded-3xl border-4 border-stone-300/50 shadow-2xl">
                    <div className="grid grid-cols-4 gap-3 md:gap-4">
                        {cards.map((card) => (
                            <button
                                key={card.id}
                                onClick={() => handleClick(card)}
                                disabled={lockBoard || card.matched}
                                className={`
                                    aspect-square w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24
                                    rounded-xl md:rounded-2xl border-4 border-stone-800
                                    font-bold text-3xl md:text-4xl lg:text-5xl
                                    transition-all duration-300 ease-out
                                    focus:outline-none focus:ring-4 focus:ring-amber-400/50
                                    ${isFlipped(card)
                                    ? card.matched
                                        ? 'bg-gradient-to-br from-emerald-300 to-teal-400 shadow-[3px_3px_0px_0px_#065f46] border-emerald-700 scale-105'
                                        : 'bg-gradient-to-br from-amber-50 to-white shadow-[3px_3px_0px_0px_#292524]'
                                    : 'bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 shadow-[4px_4px_0px_0px_#292524] hover:shadow-[6px_6px_0px_0px_#292524] hover:-translate-y-1 hover:scale-105 cursor-pointer'
                                }
                                `}
                            >
                                {isFlipped(card) ? (
                                    <span className="drop-shadow-md">{card.val}</span>
                                ) : (
                                    <span className="text-amber-700/30 text-xl md:text-2xl">✦</span>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Reset Button */}
            <div className="text-center relative z-10">
                <button
                    onClick={handleReset}
                    className="px-8 py-4 bg-gradient-to-r from-yellow-300 to-amber-400 border-4 border-stone-800 rounded-xl font-bold text-lg text-stone-800 shadow-[4px_4px_0px_0px_#292524] hover:shadow-[6px_6px_0px_0px_#292524] hover:-translate-y-1 active:shadow-[2px_2px_0px_0px_#292524] active:translate-y-0.5 transition-all"
                >
                    🔀 Shuffle & Reset
                </button>
            </div>

            {/* Win Modal */}
            {completed === 8 && (
                <div className="fixed inset-0 bg-stone-900/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 md:p-12 rounded-3xl border-4 border-stone-800 shadow-[8px_8px_0px_0px_#292524] max-w-sm w-full text-center">
                        <div className="text-6xl mb-4 animate-bounce">🎉</div>
                        <h2 className="text-4xl font-black text-stone-800 mb-2">Brilliant!</h2>
                        <p className="text-stone-600 mb-6">
                            Completed in <span className="font-bold text-stone-800">{moves}</span> moves
                        </p>

                        <div className="bg-gradient-to-r from-yellow-300 to-amber-400 rounded-2xl p-6 mb-6 border-4 border-stone-800">
                            <span className="block text-sm font-bold text-stone-700 uppercase tracking-widest mb-1">Final Score</span>
                            <span className="block text-5xl font-black text-stone-800">{score}</span>
                        </div>

                        <button
                            onClick={handleReset}
                            className="w-full px-6 py-4 bg-gradient-to-r from-emerald-400 to-teal-500 border-4 border-stone-800 rounded-xl font-bold text-xl text-white shadow-[4px_4px_0px_0px_#292524] hover:shadow-[6px_6px_0px_0px_#292524] hover:-translate-y-1 transition-all"
                        >
                            Play Again 🎮
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MemoryGame;


















/*
import React, {useState} from 'react';
import {useId} from "react";

function MemoryGame() {
    const [choiceOne,setChoiceOne] = useState(null);
    const [choiceTwo,setChoiceTwo] = useState(null);
    const [selected,setSelected] = useState(false);
    const [completed,setCompleted] = useState(0);
    const [score,setScore] = useState(100);
    const [cards,setCards] = useState([
        {id:useId(),val:'🌟',matched:false},
        {id:useId(),val:'🫐',matched:false},
        {id:useId(),val:'🫛',matched:false},
        {id:useId(),val:'🍂',matched:false},
        {id:useId(),val:'🥝',matched:false},
        {id:useId(),val:'🍇',matched:false},
        {id:useId(),val:'🥦',matched:false},
        {id:useId(),val:'🌽',matched:false},
        {id:useId(),val:'🌟',matched:false},
        {id:useId(),val:'🫐',matched:false},
        {id:useId(),val:'🫛',matched:false},
        {id:useId(),val:'🍂',matched:false},
        {id:useId(),val:'🥝',matched:false},
        {id:useId(),val:'🍇',matched:false},
        {id:useId(),val:'🥦',matched:false},
        {id:useId(),val:'🌽',matched:false},
]);

    const handleClick = (card) => {
        if(choiceOne === null) {
            setChoiceOne(card);
            return;
        }
        if(choiceOne.val === card.val){
            setCards(cards.map(curr => (curr.id === choiceOne.id || curr.id === card.id?{...curr,matched: true}:curr)));
            setScore(prev => prev+5);
            setCompleted(prev => prev+1);
            setChoiceOne(null);
        }
        else{
             setTimeout(() => {
                setChoiceOne(null);
                setScore(prev => prev-10>=0?prev-10:0);
            },1000)


        }

    }

    const handleReset = () => {
        setCards(
            cards.map(card => ({...card,matched:false}))
        )
        setScore(100);
        setCompleted(0);
    }

    return (
        <div>
            <h1 className='text-6xl'>Memory Game:{score}</h1>
            <div className='grid grid-cols-4 gap-3'>
                {cards.map(card => {
                    return <button key={card.id} className='' onClick={() => {if(card.matched===false)handleClick(card)}}>{card.val}</button>
                })}
            </div>
            <p>{choiceOne!== null?choiceOne.val:""}</p>
            <p>{choiceTwo!== null?choiceTwo.val:""}</p>
            {completed===8 && <button onClick={handleReset}>reset</button>}
        </div>
    );
}

export default MemoryGame;

 */