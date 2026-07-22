import React, { useState, useEffect } from 'react'


const TopProducts = () => {
    const [topFoods, setTop] = useState([]);

    useEffect(() => {
        fetch('http://127.0.0.1:8000/api/top_selling_foods/').then(res => res.json()).then(data => {
            setTop(data)
        })
            .catch((err) => console.log(err));
    }, []);


    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">

            <h2 className="text-xl font-bold text-gray-700 mb-5">
                🍔 Top 5 Selling Foods
            </h2>

            <div className="overflow-x-auto">

                <table className="w-full">

                    <thead>

                        <tr className="bg-rose-100 text-rose-700">

                            <th className="py-3 px-4 text-left">
                                #
                            </th>

                            <th className="py-3 px-4 text-left">
                                Food Item
                            </th>

                            <th className="py-3 px-4 text-left">
                                Food Image
                            </th>

                            <th className="py-3 px-4 text-center">
                                Total Sold
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {topFoods.length > 0 ? (

                            topFoods.map((food, index) => (

                                <tr
                                    key={index}
                                    className="border-b hover:bg-rose-50 transition"
                                >

                                    <td className="py-3 px-4 font-semibold">
                                        {index + 1}
                                    </td>

                                    <td className="py-3 px-4">
                                        {food.food__item_name}
                                    </td>

                                    <td className="py-3 px-4">
                                        <img
                                            src={`http://127.0.0.1:8000/media/${food.food__image}`}
                                            alt={food.food__item_name}
                                            className="w-14 h-14 rounded-xl object-cover shadow-md border border-gray-200 hover:scale-110 transition duration-300"
                                        />
                                    </td>

                                    <td className="py-3 px-4 text-center">

                                        <span className="bg-rose-100 text-rose-600 px-3 py-1 rounded-full font-semibold">

                                            {food.total_sold}

                                        </span>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="3"
                                    className="text-center py-8 text-gray-500"
                                >
                                    No Data Available
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    )
}

export default TopProducts;


