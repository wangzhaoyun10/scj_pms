/**
 * 通用分页组件
 */

import React from 'react';
import './Pagination.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalItems,
  onPageChange,
  onPageSizeChange,
}) => {
  const pageSizeOptions = [10, 20, 50, 100];

  const handleFirstPage = () => onPageChange(1);
  const handlePrevPage = () => onPageChange(Math.max(1, currentPage - 1));
  const handleNextPage = () => onPageChange(Math.min(totalPages, currentPage + 1));
  const handleLastPage = () => onPageChange(totalPages);

  const handlePageInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= 1 && value <= totalPages) {
      onPageChange(value);
    }
  };

  return (
    <div className="pagination">
      <span className="pagination-text">共{totalItems}条</span>
      <span className="pagination-text">共{totalPages}页</span>
      <span className="pagination-text">第</span>
      <input
        type="text"
        value={currentPage}
        onChange={handlePageInput}
        className="pagination-input"
      />
      <span className="pagination-text">页</span>
      <button
        className="pagination-btn"
        onClick={handleFirstPage}
        disabled={currentPage === 1}
      >
        |&lt;
      </button>
      <button
        className="pagination-btn"
        onClick={handlePrevPage}
        disabled={currentPage === 1}
      >
        &lt;
      </button>
      <button
        className="pagination-btn"
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
      >
        &gt;
      </button>
      <button
        className="pagination-btn"
        onClick={handleLastPage}
        disabled={currentPage === totalPages}
      >
        &gt;|
      </button>
      <select
        value={pageSize}
        onChange={(e) => onPageSizeChange(parseInt(e.target.value, 10))}
        className="pagination-select"
      >
        {pageSizeOptions.map((size) => (
          <option key={size} value={size}>
            {size}条/页
          </option>
        ))}
      </select>
    </div>
  );
};

export default Pagination;
