import React from 'react';

interface DataTableProps<T> {
  data: T[];
  columns: {
    key: string;
    title: string;
    width?: string;
    render?: (value: any, record: T, index: number) => React.ReactNode;
  }[];
  loading?: boolean;
}

export function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
}: DataTableProps<T>) {
  return (
    <div className="data-table-container">
      {loading ? (
        <div className="data-table-loading">加载中...</div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key} style={{ width: column.width }}>
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="data-table-empty">
                  暂无数据
                </td>
              </tr>
            ) : (
              data.map((record, index) => (
                <tr key={index}>
                  {columns.map((column) => (
                    <td key={column.key}>
                      {column.render
                        ? column.render(record[column.key], record, index)
                        : record[column.key]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
}
