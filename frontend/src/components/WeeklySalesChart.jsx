import React, { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

const WeeklySalesChart = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/weekly_sales_summary').then(res => res.json()).then(data => {
            setData(data)
        })
    }, []);


    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-bold m-3">
                Weekly Sales
            </h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                    <XAxis dataKey="week"></XAxis>
                    <YAxis></YAxis>
                    <Tooltip></Tooltip>
                    <Bar dataKey="sales" fill="#198754"></Bar>
                </BarChart>
            </ResponsiveContainer>

        </div>
    )
}

export default WeeklySalesChart


