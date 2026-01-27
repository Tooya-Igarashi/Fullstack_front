// javascript
import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router";

function FormComponent() {
    const navigate = useNavigate();
    const params = useParams();

    const id = params.id;
    const [train, setTrain] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        description: "",
        trainModel: "",
    });

    const getTrain = async (id) => {
        try {
            const response = await fetch(`http://145.24.237.34:8000/trains/${id}`, {
                method: 'GET',
                headers: {
                    Accept: 'application/json'
                }
            });
            const data = await response.json();
            console.log(data);
            setTrain(data);
            setFormData({
                name: data.name || "",
                description: data.description || "",
                trainModel: data.trainModel || "",
            });
        } catch (error) {
            console.error('Fout bij het ophalen van notities:', error);
        }
    }

    useEffect(() => {
        if (params.id) {
            getTrain(params.id);
        }
    }, [params.id]);

    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    async function createTrain() {
        try {
            const response = await fetch(`http://145.24.237.34:8000/trains/${id}`, {
                method: "PUT",
                headers: {
                    Accept: "application/json",
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.name,
                    description: formData.description,
                    trainModel: formData.trainModel,
                }),
            });

            const data = await response.json();
            console.log(data);
            navigate(`/trains/${data.id}`);
        } catch (error) {
            console.error("Er is een fout:", error);
        }
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        createTrain();
        console.log("Formulier verzonden:", formData);
    };

    return (
        <div className="max-w-2xl mx-auto px-4 py-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Create New Train</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Enter train name"
                        />
                    </div>

                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleInputChange}
                            rows="4"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                            placeholder="Enter train description"
                        />
                    </div>

                    <div>
                        <label htmlFor="trainModel" className="block text-sm font-medium text-gray-700 mb-2">
                            Train Model
                        </label>
                        <input
                            type="text"
                            id="trainModel"
                            name="trainModel"
                            value={formData.trainModel}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            placeholder="Enter train model"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
                    >
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
}

export default FormComponent;
