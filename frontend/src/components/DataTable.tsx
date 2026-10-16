"use client";

import React from "react";
import { ChevronLeft, ChevronRight, Search, Download } from "lucide-react";

interface DataTableProps {
  title?: string;
  columns: { header: string; accessor: string; render?: (row: any) => React.ReactNode }[];
  data: any[];
  actions?: React.ReactNode;
  loading?: boolean;
}

export default function DataTable({ title, columns, data, actions, loading }: DataTableProps) {
  return (
    <div className="bg-[var(--card)] rounded-xl shadow-md border border-gray-100 overflow-hidden">
      {(title || actions) && (
        <div className="p-3 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-2.5">
          {title && <h3 className="text-sm font-black text-gray-900 tracking-tight uppercase">{title}</h3>}
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={12} />
              <input 
                type="text" 
                placeholder="Search..." 
                className="pl-8 pr-3 py-1 bg-[var(--background)] border border-gray-100 rounded-lg text-[10px] focus:outline-none focus:ring-1 focus:ring-primary/20 transition-all w-full md:w-48 font-medium"
              />
            </div>
            {actions}
            <button className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition" title="Export">
              <Download size={14} />
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto hide-scrollbar">
        <table className="w-full text-left">
          <thead className="bg-gray-50/50">
            <tr>
              {columns.map((col, idx) => (
                <th key={idx} className="px-4 py-2 text-[9px] font-black text-gray-400 uppercase tracking-widest border-b border-gray-50">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              [1, 2, 3].map((i) => (
                <tr key={i} className="animate-pulse">
                  {columns.map((_, idx) => (
                    <td key={idx} className="px-4 py-4">
                      <div className="h-2 bg-gray-100 rounded-full w-20"></div>
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length > 0 ? (
              data.map((row, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-gray-50/50 transition-colors">
                  {columns.map((col, colIdx) => (
                    <td key={colIdx} className="px-4 py-2 text-[11px] text-gray-600 font-bold whitespace-nowrap">
                      {col.render ? col.render(row) : row[col.accessor]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length} className="px-4 py-8 text-center text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  No data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-2 border-t border-gray-100 flex items-center justify-between bg-gray-50/20">
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-tighter">
          Showing <span className="text-gray-900">{data.length > 0 ? 1 : 0}</span> to <span className="text-gray-900">{data.length}</span> of <span className="text-gray-900">{data.length}</span>
        </p>
        <div className="flex items-center gap-1">
          <button className="p-1 border border-gray-100 rounded-md hover:bg-white disabled:opacity-30" disabled>
            <ChevronLeft size={12} />
          </button>
          <button className="px-2 py-0.5 bg-primary text-white rounded-md text-[9px] font-black">1</button>
          <button className="p-1 border border-gray-100 rounded-md hover:bg-white disabled:opacity-30" disabled>
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
