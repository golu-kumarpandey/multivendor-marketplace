const Pagination = ({
  currentPage = 1,
  setCurrentPage = () => {},
  totalItem = 50,
  perPageItem = 5,
  showPageButton = 5,
}) => {
  // 1️⃣ Total pages nikaalo
  const totalPage = Math.ceil(totalItem / perPageItem);

  // 2️⃣ startPage ko FINAL karo (pehle)
  let startPage = currentPage;

  const diff = totalPage - currentPage;
  if (diff < showPageButton) {
    startPage = totalPage - showPageButton + 1;
  }

  if (startPage <= 0) {
    startPage = 1;
  }

  // 3️⃣ Ab endPage nikaalo (startPage final hone ke baad)
  let endPage = startPage + showPageButton - 1;
  if (endPage > totalPage) {
    endPage = totalPage;
  }

  // 4️⃣ Numbers ka array banao: [startPage, ..., endPage]
  const pageNumbers = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );

  return (
    <div className="flex  items-center justify-end gap-2 mt-4">
      {/* Prev Button */}
      <button
        onClick={() => setCurrentPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 rounded border border-gray-300 bg-white 
                   disabled:opacity-40 disabled:cursor-not-allowed 
                   hover:bg-gray-100 transition"
      >
        Prev
      </button>

      {/* Page Number Buttons */}
      {pageNumbers.map((num) => (
        <button
          key={num}
          onClick={() => setCurrentPage(num)}
          className={`px-3 py-1 rounded border transition ${
            currentPage === num
              ? "bg-amber-500 text-white border-amber-500"
              : "bg-blue-50 border-gray-300 hover:bg-blue-100"
          }`}
        >
          {num}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPage}
        className="px-3 py-1 rounded border border-gray-300 bg-white 
                   disabled:opacity-40 disabled:cursor-not-allowed 
                   hover:bg-gray-100 transition"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
