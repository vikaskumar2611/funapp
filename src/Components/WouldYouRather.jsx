import React, { useState } from 'react';
import axios from "axios";

function WouldYouRather() {
    const [option1, setOption1] = useState("");
    const [option2, setOption2] = useState("");
    const [start, setStart] = useState(true);
    const [hoveredOption, setHoveredOption] = useState(null);

    // Modal states
    const [showModal, setShowModal] = useState(false);
    const [percentage, setPercentage] = useState(0);

    const giveOptions = async () => {
        await axios.get('https://api.popcat.xyz/v2/wyr')
            .then(res => res.data)
            .then(res => { setOption1(res.message.ops1); setOption2(res.message.ops2) });
    }

    const startGame = () => {
        setStart(false);
        giveOptions();
    }

    const handleClick = () => {
        const per = (Math.random() * 100).toFixed(1);
        setPercentage(per);
        setShowModal(true);
    }

    const handleNext = () => {
        setShowModal(false);
        giveOptions();
    }

    const getEmoji = () => {
        if (percentage > 70) return '🔥';
        if (percentage > 50) return '👍';
        if (percentage > 30) return '🤔';
        return '💎';
    }

    const getMessage = () => {
        if (percentage > 70) return "Hot take! Very popular!";
        if (percentage > 50) return "You're with the majority";
        if (percentage > 30) return "Interesting choice!";
        return "Rare pick! You're unique!";
    }

    return (
        <div className={`min-h-screen flex items-center justify-center font-sans overflow-hidden relative ${start ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : ''}`}>

            {/* Start Screen */}
            {start && (
                <div className="relative">
                    <div className="absolute -inset-20 bg-rose-500/20 blur-3xl rounded-full animate-pulse"></div>
                    <button
                        onClick={startGame}
                        className="relative group px-12 py-8 bg-transparent border-4 border-rose-500
                                   text-rose-500 text-2xl md:text-4xl font-black uppercase tracking-widest
                                   transition-all duration-300 ease-out
                                   hover:bg-rose-500 hover:text-white hover:scale-105
                                   hover:shadow-[0_0_60px_rgba(244,63,94,0.6)]
                                   skew-x-[-6deg] active:scale-95"
                    >
                        <span className="skew-x-[6deg] inline-block">Would You Rather?</span>
                    </button>
                </div>
            )}

            {/* Game Screen */}
            {!start && (
                <div className="flex w-screen h-screen relative">
                    {/* Left Option */}
                    <div
                        onClick={handleClick}
                        onMouseEnter={() => setHoveredOption(1)}
                        onMouseLeave={() => setHoveredOption(null)}
                        className={`flex-1 flex items-center p-8 md:p-16 cursor-pointer
                                   relative overflow-hidden transition-all duration-500 ease-out
                                   bg-gradient-to-br from-slate-900 via-rose-900 to-rose-600
                                   [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)]
                                   ${hoveredOption === 1 ? 'scale-[1.02] z-10 from-rose-600 via-rose-500 to-pink-500' : 'z-0'}`}
                    >
                        <span className="absolute top-8 left-8 text-8xl md:text-9xl font-black text-white/10">1</span>
                        <div className="w-full flex justify-start pr-[25%]">
                            <p className={`relative z-10 text-white text-lg md:text-2xl lg:text-3xl font-semibold 
                                          text-left max-w-md leading-relaxed drop-shadow-2xl
                                          transition-transform duration-300
                                          ${hoveredOption === 1 ? 'scale-105' : ''}`}>
                                {option1}
                            </p>
                        </div>
                    </div>

                    {/* VS Divider */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                        <div className="relative w-16 h-16 md:w-20 md:h-20 bg-gradient-to-br from-amber-400 to-orange-500
                                       rotate-45 flex items-center justify-center shadow-2xl">
                            <span className="-rotate-45 text-slate-900 text-lg md:text-2xl font-black">OR</span>
                        </div>
                    </div>

                    {/* Right Option */}
                    <div
                        onClick={handleClick}
                        onMouseEnter={() => setHoveredOption(2)}
                        onMouseLeave={() => setHoveredOption(null)}
                        className={`flex-1 flex items-center p-8 md:p-16 cursor-pointer
                                   relative overflow-hidden transition-all duration-500 ease-out -ml-[10%]
                                   bg-gradient-to-bl from-slate-900 via-cyan-900 to-cyan-600
                                   [clip-path:polygon(15%_0,100%_0,100%_100%,0_100%)]
                                   ${hoveredOption === 2 ? 'scale-[1.02] z-10 from-cyan-600 via-cyan-500 to-teal-400' : 'z-0'}`}
                    >
                        <span className="absolute top-8 right-8 text-8xl md:text-9xl font-black text-white/10">2</span>
                        <div className="w-full flex justify-end pl-[25%]">
                            <p className={`relative z-10 text-white text-lg md:text-2xl lg:text-3xl font-semibold 
                                          text-right max-w-md leading-relaxed drop-shadow-2xl
                                          transition-transform duration-300
                                          ${hoveredOption === 2 ? 'scale-105' : ''}`}>
                                {option2}
                            </p>
                        </div>
                    </div>
                </div>
            )}

            {/* Simple Creative Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleNext}></div>

                    {/* Modal */}
                    <div className="relative bg-slate-800 rounded-3xl p-8 max-w-sm w-full text-center
                                    animate-[popIn_0.3s_ease-out] shadow-2xl border border-slate-700">

                        {/* Emoji */}
                        <div className="text-6xl mb-4">{getEmoji()}</div>

                        {/* Percentage */}
                        <div className="text-6xl font-black text-white mb-2">
                            {percentage}%
                        </div>

                        {/* Label */}
                        <p className="text-slate-400 text-sm mb-6">{getMessage()}</p>

                        {/* Simple progress bar */}
                        <div className="h-2 bg-slate-700 rounded-full overflow-hidden mb-8">
                            <div
                                className="h-full bg-gradient-to-r from-rose-500 to-cyan-500 rounded-full transition-all duration-700"
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>

                        {/* Button */}
                        <button
                            onClick={handleNext}
                            className="w-full py-3 bg-white text-slate-900 rounded-xl font-bold
                                       hover:bg-slate-100 active:scale-95 transition-all"
                        >
                            Next →
                        </button>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes popIn {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
}

export default WouldYouRather;




// import React, {useState} from 'react';
// import axios from "axios";
//
// function WouldYouRather() {
//     const [option1,setOption1] = useState("");
//     const [option2,setOption2] = useState("");
//     const [start,setStart] = useState(true);
//
//     const giveOptions = async () => {
//         await axios.get('https://api.popcat.xyz/v2/wyr')
//             .then(res =>  res.data)
//             .then(res =>  {setOption1(res.message.ops1); setOption2(res.message.ops2)});
//
//
//     }
//
//     const startGame = () => {
//         setStart(false);
//         giveOptions();
//     }
//
//     const getID = (ops1,ops2) => {
//         const sorted = [ops1,ops2].sort();
//         return `${option1}_${option2}`;
//     }
//
//     const handleClick = () => {
//         /*
//         const quesID = getID(option1,option2);
//
//         const db = JSON.parse(localStorage.getItem("wyr_polls_db") || []);
//
//         if(!db[quesID]){
//             db[quesID] = {
//                 ops1_count:0,
//                 ops2_count:0,
//             }
//         }
//         if(selection === 1){
//             db[quesID].ops1_count++;
//         }
//         else{
//             db[quesID].ops2_count++;
//         }
//
//         localStorage.setItem("wyr_polls_db",JSON.stringify(db));
//
//         const stats = db[quesID];
//         const total = stats.ops1_count+stats.ops2_count;
//
//         let per;
//         if(selection === 1){
//             per = stats.ops1_count/total;
//         }
//         else{
//             per = stats.ops2_count/total;
//         }
//         */
//         const per = (Math.random()*100).toFixed(2);
//
//         alert(`${per}% people agree with you`);
//         giveOptions();
//     }
//
//     return (
//         <div>
//             {start && <button onClick={startGame}>Would You Rather?</button>}
//             {start === false && <button onClick={handleClick}>{option1}</button>}
//             <br/>
//             {start === false && <button onClick={handleClick}>{option2}</button>}
//         </div>
//     );
// }
//
// export default WouldYouRather;