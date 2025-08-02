"use client";

import React, { useMemo } from 'react';
import LoadingSpinner from '../atoms/LoadingSpinner';
import { cn } from '@/lib/utils/cn';
import PaginationComponent from './PaginationComponent';
import PaymentStatusCell from '../atoms/PaymentStatusCell';
import { PAYMENT_STATUS } from '@/enums/paymentStatus';
import { format } from 'date-fns';

export type THeaderConfig = {
  label: string,
  type: "number" | "date" | "string" | "status",  //These are not primitive types, They are just type we know about them
  // and we will put them by ourselves when passing the headersConfig object
  // so 'status' type is just to tell us that we will use a different thing when rendering the status cell, I made small component for it.
  defaultValue?: string,  // The value we will display it when the cell is empty or null;
  align?: 'left' | 'center' | 'right',
  // We still can add any other configurations as we want 
}

interface ICustomTableProps<T> {
  data: T[];
  // headersConfig: {[key in keyof T]: THeaderConfig};
  headersConfig: Record<keyof T, THeaderConfig>;
  containerStyle?: string;
  isLoading?: boolean;
  noOfPages?: number;
  totalCount?: number;
}

const CustomTable = <T extends object>({
  data,
  headersConfig,
  containerStyle = '',
  isLoading = false,
  noOfPages = 0,
  totalCount = 0,
}: ICustomTableProps<T>) => {

  const headers = useMemo(() => Object.keys(headersConfig), [headersConfig]);

  const renderCell = (key: keyof T, row: T, header: THeaderConfig) => {
    if (!row[key as keyof T]) return header.defaultValue;
    if (header.type == "number" || header.type == "string") { // Just ordinary number or string value;
      return row[key as keyof T];
    } else if (header.type == "status") {
      return <PaymentStatusCell status={row[key as keyof T] as PAYMENT_STATUS} />
    } else if (header.type == "date") {
      return format(new Date(row[key as keyof T] as string), "MMM d, yyyy h:mm a");
    } else {
      return row[key as keyof T]
    }
  }

  return (
    <div
      className={cn("relative flex overflow-x-auto flex-col gap-4 w-full max-w-[90vw] md:w-custom-md md:max-w-custom-md max-h-custom-max min-h-[140px]", containerStyle)}>
      <table className="divide-y divide-gray-200 w-full">
        <thead className="bg-gray-50 w-full">
          <tr className='w-full'>
            {headers.map((key, idx) => {
              const header = headersConfig[key as keyof T]
              return (
                <th
                  key={idx}
                  className={cn("px-6 py-3 text-nowrap text-xs font-medium text-gray-500 tracking-wider",
                    header.align == 'left' ? 'text-left' : header.align == 'right' ? 'text-right' : 'text-center',
                  )}
                >
                  {header.label}
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200 w-full">
          {data?.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {headers.map((key, colIndex) => {
                const header = headersConfig[key as keyof T];
                return (
                  <td
                    key={colIndex}
                    className={cn("px-6 py-4 whitespace-nowrap text-sm",
                      header.align == 'left' ? 'text-left' : header.align == 'right' ? 'text-right' : 'text-center',
                    )}
                  >
                    <>
                      {renderCell(key as keyof T, row, header)}
                    </>
                  </td>
                );
              })}
            </tr>
          ))
          }
        </tbody>
      </table>
      <div className='w-full flex justify-center items-center'>
        {isLoading ? (
          <LoadingSpinner />
        ) :
          data?.length === 0 || !data ? (
            <div className="text-center py-8 text-gray-500">
              No data available
            </div>
          ) : (
            <></>
          )
        }
      </div>
      <PaginationComponent totalCount={totalCount} noOfPages={noOfPages} />
    </div>
  );
};

export default CustomTable;