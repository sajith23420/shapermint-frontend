const Pagination = () => {
    return (
        <div className="flex justify-center items-center space-x-2 mt-12 mb-8">
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
                Previous
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-white bg-[#0c1f32]">
                1
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
                2
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
                3
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100">
                Next
            </button>
        </div>
    );
};

export default Pagination;
