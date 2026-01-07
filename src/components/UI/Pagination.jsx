const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const visiblePages = 3; // Show only 3 pages at a time

  // Logic to determine the range of pages to show
  let startPage = Math.max(1, currentPage - 1);
  let endPage = Math.min(totalPages, startPage + visiblePages - 1);

  // Adjust startPage if we are near the end so we always show 3 buttons if possible
  if (endPage - startPage + 1 < visiblePages) {
    startPage = Math.max(1, endPage - visiblePages + 1);
  }

  // Common button styles
  const btnBaseStyles =
    "px-4 py-2 border rounded-md font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1";
  
  const inactiveStyles =
    "bg-white text-gray-700 border-gray-300 hover:bg-gray-50";
  
  const activeStyles = 
    "bg-blue-600 text-white border-blue-600 hover:bg-blue-700";

  const disabledStyles = 
    "disabled:opacity-50 disabled:cursor-not-allowed";

  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      <button
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
        className={`${btnBaseStyles} ${inactiveStyles} ${disabledStyles}`}
      >
        Prev
      </button>

      {Array.from(
        { length: endPage - startPage + 1 },
        (_, i) => startPage + i
      ).map((number) => (
        <button
          key={number}
          onClick={() => setCurrentPage(number)}
          className={`${btnBaseStyles} ${
            currentPage === number ? activeStyles : inactiveStyles
          }`}
        >
          {number}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
        className={`${btnBaseStyles} ${inactiveStyles} ${disabledStyles}`}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;