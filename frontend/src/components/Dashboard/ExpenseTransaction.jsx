import React from 'react'
import { LuArrowRight } from "react-icons/lu";
import TransactionInfoCard from '../Cards/TransactionInfoCard';
import moment from 'moment';

const ExpenseTransaction = (transactions, onSeeMore) => {
  // Access the actual array inside `transactions.transactions`
const safeTransactions = Array.isArray(transactions?.transactions) ? transactions.transactions : [];

  return (
    <div className='card'> 
      <div className="flex items-center justify-between">
      <h5 className='text-lg'>Expenses</h5>
      <button className='card-btn' onClick={() => navigate("/expenses")}>
          See All <LuArrowRight className='text-base' />
        </button>
      </div>

      <div className="mt-6">
        {safeTransactions?.slice(0,5)?.map((expense) => (
          <TransactionInfoCard
          key={expense._id}
          title={expense.source}
          icon={expense.icon}
          date={moment(expense.date).format("Do MM YYYY")}
          amount={expense.amount}
          hideDeleteBtn
          />
        ))}
      </div>
    </div>
  )
}

export default ExpenseTransaction