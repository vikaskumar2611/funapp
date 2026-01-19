import React, {useEffect, useState} from 'react';

function RoastOrToastApp() {
    const [pickup,setPickUp] = useState("");
    const [insult,setInsult] = useState("");
    const [curr,setCurr] = useState(null);
    const proxyUrl = 'https://corsproxy.io/?';

    const getInsult = async () => {
        //const targetUrl = 'https://evilinsult.com/generate_insult.php?lang=en&type=json';


        //const encodedUrl = encodeURIComponent(targetUrl);

        await fetch('https://evilinsult.com/generate_insult.php?lang=en&type=json')
           //.then(res => res.json())
            .then(res => console.log(res));

    }

    const getPickUp = async () => {
        await fetch(`https://api.popcat.xyz/v2/pickuplines`)
            .then(res => res.json())
            .then(res => (setPickUp(res.message.pickupline)));
    }


    const handleClick = () => {
        const soft = false;
        if(soft){
            getPickUp();
            setCurr(true);
        }
        else {
            getInsult();
            setCurr(false);
        }
    }

    return (
        <div>
            {curr && curr===true?<p>{pickup}</p>:<p>{insult}</p>}

            <button onClick={handleClick}>blow my mind</button>

        </div>
    );
}

export default RoastOrToastApp;