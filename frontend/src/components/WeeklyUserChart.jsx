import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'

const WeeklyUserChart = () => {
    const [data, setData] = useState([]);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/weekly_user_registration/').then(res => res.json()).then(data => {
            setData(data)
        })
    }, []);


    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-bold m-3">
                📊 Weekly New Users
            </h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray="3 3"></CartesianGrid>
                    <XAxis dataKey="week"></XAxis>
                    <YAxis></YAxis>
                    <Tooltip></Tooltip>
                    <Line type="monotone" dataKey="new_users" fill="navy-blue"></Line>
                </LineChart>
            </ResponsiveContainer>

        </div>
    )
}

export default WeeklyUserChart


