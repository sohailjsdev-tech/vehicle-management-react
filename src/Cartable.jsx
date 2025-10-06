import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

const Cartable = () => {
    const [cardata, setCardata] = useState('')
    const token = localStorage.getItem("token")
    const [error, setError] = useState()
    const navigate = useNavigate();

    useEffect(() => {
        fetch("https://vehicle-view-backend.vercel.app/api/vehicles")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch data");
                }
                return res.json();
            })
            .then((data) => {
                setCardata(data);
            })
            .catch((error) => {
                setError(error.message);
            });
    }, []);

    function removedata(id) {
        console.log(id);
        if (window.confirm('Are you sure you want delete')) {
            fetch("https://vehicle-view-backend.vercel.app/api/vehicles" + id, {
                method: 'DELETE'
            })
                .then((res) => {
                    console.log(res);
                    alert("remove car data successfully")
                    window.location.reload()
                })
        }
    }

    if (!token) {
        return <Navigate to={"/loginpage"} />
    }

    return (
        <div>
            <div className='btn'>
                <button to="/loginpage" className="bg-green-500 p-2 px-6 rounded-[5px] text-white font-bold hover:bg-slate-500 hover:text-white" onClick={() => {
                    localStorage.removeItem("token")
                    navigate("/loginpage")
                }}>Logout</button>
            </div>
            <div className="w-[1100px] bg-white m-auto shadow-lg border-t-4 border-purple-500 rounded-lg p-6 mb-6 mt-6">
                <h1 className='text-center font-bold text-[25px]'>Car Record</h1>
                <div className='p-4 mt-4'>
                    <Link to="/car/create" className='bg-yellow-800 font-bold p-2 px-4 rounded-[5px] text-white mt-4'>Add new Car</Link>

                    <table className='w-full mt-5 font-bold bg-white rounded-md overflow-hidden shadow-md'>
                        <thead className='bg-purple-500 h-[50px] text-white'>
                            <tr className='text-left p-4'>
                                <th className='p-3'>id</th>
                                <th className='p-3'>vehicleModel</th>
                                <th className='p-3'>vehicleBrandName</th>
                                <th className='p-3'>vehicleColor</th>
                                <th className='p-3'>ownerName</th>
                                <th className='p-3'>Actions</th>
                            </tr>
                        </thead>
                        {
                            error ?
                                <h2 className='text-red-600'>{error}</h2>
                                :
                                <tbody >
                                    {
                                        cardata ? cardata.map((v, i) => (
                                            <tr key={i} className='hover:bg-slate-500 hover:text-white'>
                                                <td className='p-3 text-left'>{v.id}</td>
                                                <td className='p-3 text-left'>{v.vehicleModel}</td>
                                                <td className='p-3 text-left'>{v.vehicleBrandName}</td>
                                                <td className='p-3 text-left'>{v.vehicleColor}</td>
                                                <td className='p-3 text-left'>{v.ownerName}</td>
                                                <td className='p-3 text-left flex' >
                                                    <Link to={`/car/view/${v.id}`} className="bg-green-500 p-1 px-2 rounded-[5px] text-white font-bold">View</Link>
                                                    <Link to={`/car/edit/${v.id}`} className="bg-purple-500 p-1 px-2 rounded-[5px] text-white ml-2 font-bold">Edit</Link>
                                                    <button onClick={() => removedata(v.id)} className="bg-red-500 p-1 px-2 rounded-[5px] text-white ml-2 font-bold">Delate</button>
                                                </td>
                                            </tr>
                                        )
                                        ) : null
                                    }
                                </tbody>
                            }
                            </table>       
                </div>
            </div>
        </div>
    )
}

export default Cartable