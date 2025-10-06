import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom'

const Viewcar = () => {
    const [cardata,setCardata] = useState()

    
    const {carid} = useParams()
    console.log(carid);

useEffect(()=>{
    fetch('https://vehicle-view-backend.vercel.app/api/vehicles/'+carid)
      .then((res)=>res.json())
       .then((data)=>{
            console.log(data)
            setCardata(data)
         }
        )
    
},[])
    
  return (
         <div className="w-[800px] bg-white m-auto shadow-lg border-t-4 border-yellow-500 rounded-lg p-6 mt-10">
                <h1 className='text-center font-bold text-[25px]'>Car Details</h1>
               {cardata &&  <div className='mt-4'>
                    <p><strong>vccNo: </strong>{cardata.vccNo}</p>
                    <p><strong>vccGenerationDate: </strong>{cardata.vccGenerationDate}</p>
                    <p><strong>chassisNo: </strong>{cardata.chassisNo}</p>
                    <p><strong>engineNumber: </strong>{cardata.engineNumber}</p>
                    <p><strong>yearOfBuilt: </strong>{cardata.yearOfBuilt}</p>
                    <p><strong>vehicleDrive: </strong>{cardata.vehicleDrive}</p>
                    <p><strong>countryOfOrigin: </strong>{cardata.countryOfOrigin}</p>
                    <p><strong>engineCapacity: </strong>{cardata.engineCapacity}</p>
                    <p><strong>carriageCapacity: </strong>{cardata.carriageCapacity}</p>
                    <p><strong>passengerCapacity: </strong>{cardata.passengerCapacity}</p>
                    <p><strong>vehicleModel: </strong>{cardata.vehicleModel}</p>
                    <p><strong>vehicleBrandName: </strong>{cardata.vehicleBrandName}</p>
                    <p><strong>vehicleType: </strong>{cardata.vehicleType}</p>
                    <p><strong>vehicleColor: </strong>{cardata.vehicleColor}</p>
                    <p><strong>specificationStandardName: </strong>{cardata.specificationStandardName}</p>
                    <p><strong>declarationNumber: </strong>{cardata.declarationNumber}</p>
                    <p><strong>declarationDate: </strong>{cardata.declarationDate}</p>
                    <p><strong>ownerCode: </strong>{cardata.ownerCode}</p>
                    <p><strong>ownerName: </strong>{cardata.ownerName}</p>
                    <p><strong>printRemarks: </strong>{cardata.printRemarks}</p>
                </div>}
                <div className='mt-4'>
                    <Link to="/" className="bg-red-500 p-2 px-5 rounded-[5px] text-white font-bold">Back</Link>
                </div>
            </div>
  )
}

export default Viewcar