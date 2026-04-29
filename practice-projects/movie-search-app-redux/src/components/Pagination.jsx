const Pagination = ({ currentPage, totalPages, onPageChange }) => {
    const handlePageChange = (page) => {
        if (page !== currentPage) {
            onPageChange(page);
        }
    };

    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
        pages.push(
            <button
                key={i}
                onClick={() => handlePageChange(i)}
                disabled={i === currentPage}
                className={`px-4 py-2 mx-1 rounded-lg font-semibold transition-all duration-200 ${
                    i === currentPage
                        ? 'bg-purple-600 text-white cursor-not-allowed shadow-lg shadow-purple-500/50'
                        : 'bg-slate-700 text-blue-300 hover:bg-slate-600 hover:text-blue-200 cursor-pointer'
                }`}
            >
                {i}
            </button>
        );
    }

    return (
        <div className="flex justify-center items-center flex-wrap gap-2 my-12 pb-8">
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    currentPage === 1
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer shadow-lg'
                }`}
            >
                Previous
            </button>
            {pages}
            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className={`px-4 py-2 rounded-lg font-semibold transition-all duration-200 ${
                    currentPage === totalPages
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer shadow-lg'
                }`}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;