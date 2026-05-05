export default function QueueDisplay({ queue, onUpdate, removeQueue }) {
    const getStatusColor = (status) => {
        switch (status) {
            case "waiting":
                return "orange"

            case "Serving...":
                return "blue"
            case "completed":
                return 'green'

            default:
                return "white"
        }
    }

    return (
        <>
            <div className='w-1/2 min-h-64 mx-auto  bg-gray-800 border border-purple-700 rounded-2xl mr-4 mt-24 flex flex-col'>
                <h3 className='text-purple-500 font-mono font-bold ml-4 mt-2 mb-6 text-2xl'>Current queue</h3>
                <div className="font-semibold text-2xl font-sans flex justify-center items-center ">

                    {queue.length === 0 ? (<p className=" text-gray-600 text-center mt-12">No Customer data</p>) :
                        (<div>
                            <div>
                                {queue.map(customer => (
                                    <div className="w-140 " key={customer.id}>
                                        <div className=" bg-gray-950 text-white rounded-xl flex justify-between m-2 ">
                                            <div className="flex flex-col">
                                                <h3 className="font-sans text-xl px-2 mt-1">{customer.name}</h3>
                                                <p className="font-light text-xl px-2  text-gray-400 font-sans ">{customer.service}</p>
                                                <p className="font-extralight text-lg px-2 font-sans" style={{ color: getStatusColor(customer.status) }}>{customer.status}</p>
                                            </div>
                                            <span className="flex gap-4 items-center mr-4">
                                                {customer.status === "waiting" && (
                                                    <button
                                                        className="bg-green-500 text-white rounded-lg p-2"
                                                        onClick={() => onUpdate(customer.id, "serving")}
                                                    >
                                                        Serve
                                                    </button>
                                                )}

                                                {customer.status === "serving" && (
                                                    <button
                                                        className="bg-yellow-500 text-white rounded-lg p-2"
                                                        onClick={() => onUpdate(customer.id, "completed")}
                                                    >
                                                        Complete
                                                    </button>
                                                )}

                                                {customer.status === "completed" && (
                                                    <button
                                                        className="bg-red-500 text-white rounded-lg p-2"
                                                        onClick={() => removeQueue(customer.id)}
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>)}
                </div>
            </div>
        </>
    )
}