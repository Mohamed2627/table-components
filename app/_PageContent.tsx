"use client";

import React from 'react';
import { useGetOrders } from '@/hooks/orders/useGetOrders';
import CustomTable, { THeaderConfig } from '@/components/table/CustomTable';
import { IOrder } from '@/models/order';


const headers: Record<keyof IOrder, THeaderConfig> = {
  id: {
    label: '#Id',
    type: "number",
    align: 'left',
    defaultValue: "###",  // We will display this value when the cell is empty or null. 
    // This is put according to the requirements, may be 'N/A' or '-'.
  },
  amount_cents: {
    label: 'Amount',
    type: "number",
    align: 'center',
    defaultValue: "###",
  },
  currency: {
    label: 'Currency',
    type: "string",
    align: 'center',
    defaultValue: "###",
  },
  payment_status: {
    label: 'Payment Status',
    type: "status",
    align: 'center',
    defaultValue: "###",
  },
  created_at: {
    label: 'Created At',
    type: "date",
    align: 'center',
    defaultValue: "###",
  }
}

const PageContent = () => {

  // Hooks------------------------------------------
  const { ordersList, isLoading, noOfPages, totalCount } = useGetOrders()

  return (
    <div className='w-full h-full'>
      <CustomTable
        data={ordersList}
        headersConfig={headers}
        isLoading={isLoading}
        totalCount={totalCount}
        noOfPages={noOfPages}
      />
    </div>
  )
}

export default PageContent