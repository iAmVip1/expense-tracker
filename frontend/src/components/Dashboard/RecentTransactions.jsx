import React from 'react'
import { LuArrowRight } from "react-icons/lu";
import moment from 'moment';
import TransactionInfoCard from '../Cards/TransactionInfoCard';

const RecentTransactions = (transactions, onSeeMore) => {
    console.log(Array.isArray(transactions));  // Should log 'true' if it's an array
console.log(transactions);  // Inspect the actual value of transactions

// Access the actual array inside `transactions.transactions`
const safeTransactions = Array.isArray(transactions?.transactions) ? transactions.transactions : [];

const recentTransactions = [...safeTransactions]
  .sort((a, b) => new Date(b.date) - new Date(a.date)) // sort by date (most recent first)
  .slice(0, 5); // take only the top

  return (
    <div className="card">
        <div className="flex items-center justify-between">
            <h5 className='text-lg'>Recent Transactions</h5>
            <button className='card-btn' onClick={onSeeMore}>
                See All <LuArrowRight className='"text-base' />
            </button>
        </div>

        <div className="mt-6">
            {/* {transactions?.slice(0,5)?.map((item) => ( 
                <TransactionInfoCard
                key={item._id}
                title={item.type == 'expense' ? item.category : item.source}
                icon={item.icon}
                date={moment(item.date).format("Do MM YYYY")}
                amount={item.amount}
                type={item.type}
                hideDeleteBtn
                />
            ))} */}
           {recentTransactions.map((item) => (
  <TransactionInfoCard
    key={item._id}
    title={item.source}
    icon={item.icon}
    date={moment(item.date).format("Do MM YYYY")}
    amount={item.amount}
    type={item.type}
    hideDeleteBtn
  />
))}

      {safeTransactions.length > 5 && (
        <button onClick={onSeeMore}>See More</button>
      )}
        </div>
    </div>
  )
}

export default RecentTransactions