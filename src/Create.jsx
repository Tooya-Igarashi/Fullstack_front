import { useState } from "react";
import {useNavigate} from "react-router";

function FormComponent() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
    });

    // Generieke handler voor het bijwerken van de state
    const handleInputChange = (event) => {
        const { name, value } = event.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };
    async function createTrain() {
        try {
            const response = await fetch("http://145.24.237.34:8000/trains", {
                method: "POST",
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
            console.error("Er is een fout opgetreden:", error);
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