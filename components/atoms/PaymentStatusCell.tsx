import { PAYMENT_STATUS } from '@/enums/paymentStatus';
import { cn } from '@/lib/utils/cn';
import React from 'react';

interface IPaymentStatusCellProps {
  status: PAYMENT_STATUS;
}

const PaymentStatusCell = ({ status }: IPaymentStatusCellProps) => {
  const statusText = status === PAYMENT_STATUS.PAID ? 'PAID' : 'UNPAID';
  const statusColor = status === PAYMENT_STATUS.PAID ? 'bg-green-500' : 'bg-red-500';
  const icon = status === PAYMENT_STATUS.PAID ? '✓' : '✗';

  return (
    <span
      className={cn("inline-flex items-center text-white px-3 py-1 text-sm rounded-full font-semibold", statusColor)}
    >
      <span className="mr-2">{icon}</span>
      {statusText}
    </span>
  );
};

export default PaymentStatusCell;