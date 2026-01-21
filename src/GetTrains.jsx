import {useEffect, useState} from "react";
import Note from "./Trains.jsx";
import Trains from "./Trains.jsx";

function App() {
    const [trains, setTrains] = useState([]);
    const getTrains = async () => {
        console.log('get trains');

        try {
            const response = await fetch("http://145.24.237.34:8000/trains", {
                method: 'GET',
                headers: {
                    Accept: 'application/json'
                }
            });
            const data = await response.json();
            console.log(data); //data.items is de array met notities

            setTrains(data.items);
        } catch (error) {
            console.error('Fout bij het ophalen van notities:', error);
        }
    }

    useEffect(() => {
        getTrains();
    }, []);
    return <>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trains.map((train) => (
                <Trains key={train.id} train={train}/>
            ))}
        </ul>
    </>
}

export default App;