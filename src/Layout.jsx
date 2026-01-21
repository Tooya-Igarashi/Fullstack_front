import { Link, Outlet } from "react-router";

function Layout() {
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white shadow-md">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex space-x-8">
                            <Link
                                to={`/`}
                                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-blue-600 font-medium transition-colors duration-200"
                            >
                                Home
                            </Link>
                            <Link
                                to={`/create`}
                                className="inline-flex items-center px-1 pt-1 text-gray-900 hover:text-blue-600 font-medium transition-colors duration-200"
                            >
                                Create
                            </Link>
                        </div>
                    </div>
                </nav>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;