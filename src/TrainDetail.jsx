import {useParams} from "react-router";
import {useEffect, useState} from "react";
import Trains from "./Trains.jsx";
function TrainDetail() {
    const params = useParams();

    const id = params.id;
    const [trains, setTrains] = useState([]);
    const getNote = async (id) => {

        try {
            const response = await fetch(`http://145.24.237.34:8000/trains/${id}`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json'
                }
            });
            const data = await response.json();
            console.log(data); //data.items is de array met notities

            setTrains(data);
        } catch (error) {
            console.error('Fout bij het ophalen van notities:', error);
        }
    }

    useEffect(() => {
        getNote(params.id);
    }, [params.id]);
    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-gray-900 mb-2">
                        Train Detail <span className="text-blue-600">#{id}</span>
                    </h1>
                    <div className="w-20 h-1 bg-blue-600 rounded-full"></div>
                </div>

                <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                            {trains?.name ?? "No title available"}
                        </h2>
                        <p className="text-gray-600 text-lg">
                            {trains?.description ?? "No description available"}
                        </p>
                    </div>

                    <div className="bg-blue-50 rounded-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4">Model Information</h3>
                        <p className="text-gray-700 text-lg">
                            <span className="font-medium">Model:</span> {trains?.trainModel ?? "No model information available"}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default TrainDetail;