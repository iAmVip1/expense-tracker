export const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email)
}

export const getInitials = (name) =>{
    if (!name) return "";

    const words = name.split(" ");
    let initials = "";

    for (let i = 0; i < Math.min(words.length, 2); i++) {
       initials += words[i] [0];
    }

    return initials.toUpperCase();
}

export const addThousandSeparator = (num) => {
    if (num == null || isNaN(num)) return "";

    const [integerPart, fractionalPart] = num.toString().split(".");
    const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
}

export const prepareExpenseBarChartData = (data = []) => {
    const charData = data.map((item) => ({
        source: item?.source,
        amount: item?.amount,
    }));
    return charData;
}

import moment from 'moment';

export const prepareIncomeBarChartData = (data = []) => {
  if (!data || data.length === 0) return [];

  const chartData = data.map((item) => ({
    month: moment(item?.date).format('Do MMM'),  // e.g., "21st Apr"
    source: item?.source,
    amount: Number(item?.amount) || 0,   // ✅ Add this
  }));

  return chartData;
}

export const prepareExpenseLineChartData = (data =[]) => {
    const sortedData = [...data].sort((a,b) => new Date(a.date) - new Date(b.date))

    const chartData = sortedData.map((item) => ({
    month: moment(item?.date).format('Do MMM'),  // e.g., "21st Apr"
    amount: item?.amount,   
    source: item?.source,
    }))

    return chartData;
}