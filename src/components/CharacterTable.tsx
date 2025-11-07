import React from 'react';
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { Link } from '@tanstack/react-router';
import { Character } from '../types/api';

const columnHelper = createColumnHelper<Character>();

const columns = [
  columnHelper.accessor('image', {
    header: 'Avatar',
    cell: (info) => (
      <img
        src={info.getValue()}
        alt={info.row.original.name}
        className="w-12 h-12 rounded-full object-cover"
      />
    ),
    enableSorting: false,
  }),
  columnHelper.accessor('name', {
    header: 'Character Name',
    cell: (info) => (
      <Link
        to="/character/$id"
        params={{ id: info.row.original.id.toString() }}
        className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
      >
        {info.getValue()}
      </Link>
    ),
  }),
  
  columnHelper.accessor('species', {
    header: 'Species',
  }),
  columnHelper.accessor('gender', {
    header: 'Gender',
  }),
  columnHelper.accessor('origin.name', {
    header: 'From',
    cell: (info) => (
      <span className="text-sm text-gray-600">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: (info) => {
      const status = info.getValue();
      const statusColors = {
        Alive: 'bg-green-100 text-green-800',
        Dead: 'bg-red-100 text-red-800',
        unknown: 'bg-gray-100 text-gray-800',
      };
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
          {status}
        </span>
      );
    },
  }),
  columnHelper.accessor('created', {
    header: 'Created Date',
    cell: (info) => {
      const dateStr = info.getValue();
      const date = new Date(dateStr);
      return (
        <span className="text-sm text-gray-700">
          {date.toLocaleDateString()}
        </span>
      );
    },
  }),
  columnHelper.display({
    id: 'action',
    header: 'Action',
    cell: (info) => (
      <Link
        to="/character/$id"
        params={{ id: info.row.original.id.toString() }}
        className="text-blue-600 hover:text-blue-800 font-semibold underline"
      >
        View Detail
      </Link>
    ),
  }),
];

interface CharacterTableProps {
  characters: Character[];
}

export const CharacterTable: React.FC<CharacterTableProps> = ({ characters }) => {
  const table = useReactTable({
    data: characters,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id} className="hover:bg-gray-50">
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id} className="px-6 py-4 whitespace-nowrap">
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};