import React, { useState } from 'react'

const CancelOrderModal = ({ show, handleClose, orderNumber, paymentMode }) => {
    const [remark, setRemark] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    if (!show) return null;

    const handleSubmit = async () => {
        setError("");
        setMessage("");

        if (!remark.trim()) {
            setError('Please provide a reason for cancellation')
        }
        try {
            setLoading(true);
            const response = await fetch(`http://127.0.0.1:8000/api/cancel_order/${orderNumber}/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    remark
                })
            })

            const result = await response.json();
            if (response.ok) {
                let msg = result.message;
                if (paymentMode == 'online') {
                    msg += '\nSince you paid online, your amount will be refunded to your account within 2 days'
                }
                setMessage(msg);
                setRemark('')
                setTimeout(() => {
                    handleClose();
                    window.location.reload();
                }, 2000);
            }
            else {
                setError(result.message || 'Failed to cancel order')
            }
        }
        catch (err) {
            setError('Something went wrong!')
        } finally {

            setLoading(false);

        }
    }
    return (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

            <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden">

                {/* Header */}

                <div className="bg-red-50 p-8 text-center">

                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto">

                        <span className="text-4xl">⚠️</span>

                    </div>

                    <h2 className="text-2xl font-bold mt-5">
                        Cancel Order?
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Please tell us why you're cancelling this order.
                    </p>

                </div>

                {/* Body */}

                <div className="p-8">

                    <textarea
                        rows="5"
                        value={remark}
                        onChange={(e) => setRemark(e.target.value)}
                        placeholder="Enter cancellation reason..."
                        className="w-full border rounded-2xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-red-400"
                    />

                    {error && (
                        <p className="text-red-500 mt-3">
                            {error}
                        </p>
                    )}

                    {message && (
                        <p className="text-green-600 mt-3 whitespace-pre-line">
                            {message}
                        </p>
                    )}

                </div>

                {/* Footer */}

                <div className="flex gap-4 px-8 pb-8">

                    <button
                        onClick={handleClose}
                        className="flex-1 py-3 rounded-2xl border font-semibold hover:bg-gray-100"
                    >
                        Keep Order
                    </button>

                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex-1 py-3 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold"
                    >
                        {loading ? "Cancelling..." : "Cancel Order"}
                    </button>

                </div>

            </div>

        </div>

    );
};

export default CancelOrderModal
