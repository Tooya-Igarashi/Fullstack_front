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
            </div>
        </div>
    );
}
export default Products;