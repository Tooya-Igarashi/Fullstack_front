import { useEffect, useState } from "react";
import Trains from "./Trains.jsx";

function GetPagination() {
    const [pages, setPages] = useState(null); // null until loaded
    const [items, setItems] = useState([]);
    const baseUrl = "http://145.24.237.34:8000/trains";

    // fetch by URL (default to first page)
    const fetchPage = async (url = `${baseUrl}?page=1&limit=6`) => {
        try {
            const response = await fetch(url, {
                method: "GET",
                headers: { Accept: "application/json" },
            });
            const data = await response.json();
            setItems(data.items || []);
            setPages(data.pagination || null);
        } catch (error) {
            console.error("Error fetching page:", error);
        }
    };

    useEffect(() => {
        fetchPage(); // async call, setState happens after await -> no sync setState in effect
    }, []);

    const nextHref = pages?._links?.next?.href ?? null;
    const prevHref = pages?._links?.previous?.href ?? null;

    return (
        <>
            <div className="mb-4 flex items-center gap-2">
                {prevHref && (
                    <button
                        onClick={() => fetchPage(prevHref)}
                        className="px-3 py-1 bg-gray-200 rounded"
                    >
                        Previous
                    </button>
                )}
                {nextHref && (
                    <button
                        onClick={() => fetchPage(nextHref)}
                        className="px-3 py-1 bg-gray-200 rounded"
                    >
                        Next
                    </button>
                )}
                <span className="ml-4 text-sm">
          Page: {pages?.currentPage ?? "-"} / {pages?.totalPages ?? "-"} (
                    {pages?.totalItems ?? "-"} items)
        </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((train) => (
                    <Trains key={train.id} train={train} />
                ))}
            </ul>
        </>
    );
}

export default GetPagination;
