import {Link} from "react-router";

function Products({train}) {
    return (
        <div className="bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-200 p-6">
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{train.name}</h1>
                    <div className="flex items-center space-x-4 mt-2">
                        <span className="text-gray-600">Model: {train.trainModel}</span>
                    </div>
                </div>
            </div>

            <div className="flex space-x-3">
                <Link
                    to={`/trains/${train.id}`}
                    className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 font-medium transition-colors duration-200"
                >
                    Details
                </Link>

                <Link
                    to={`/trains/edit/${train.id}`}
                    className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium transition-colors duration-200"
                >
                    Edit
                </Link>

                <Link
                    to={`/delete/${train.id}`}
                    className="px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 font-medium transition-colors duration-200"
                >
                    Delete
                </Link>
            </div>
        </div>
    );
}
export default Products;