import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Carcreate = () => {
    const [vccNo, setVccNo] = useState('')
    const [vccGenerationDate, setVccGenerationDate] = useState('')
    const [chassisNo, setChassisNo] = useState('')
    const [engineNumber, setEngineNumber] = useState('')
    const [yearOfBuilt, setYearOfBuilt] = useState('')
    const [vehicleDrive, setVehicleDrive] = useState('')
    const [countryOfOrigin, setCountryOfOrigin] = useState('')
    const [engineCapacity, setEngineCapacity] = useState('')
    const [carriageCapacity, setCarriageCapacity] = useState('')
    const [passengerCapacity, setPassengerCapacity] = useState('')
    const [vehicleModel, setVehicleModel] = useState('')
    const [vehicleBrandName, setVehicleBrandName] = useState('')
    const [vehicleType, setVehicleType] = useState('')
    const [vehicleColor, setVehicleColor] = useState('')
    const [specificationStandardName, setSpecificationStandardName] = useState('')
    const [declarationNumber, setDeclarationNumber] = useState('')
    const [declarationDate, setDeclarationDate] = useState('')
    const [ownerCode, setOwnerCode] = useState('')
    const [ownerName, setOwnerName] = useState('')
    const [printRemarks, setPrintRemarks] = useState('')

    const navgate = useNavigate()
    const [validation, setValidation] = useState(false)

    function formsubmit(e) {
        e.preventDefault()
         const isNotDataFilled = 
         vccNo.length === 0 || vccGenerationDate.length === 0 || chassisNo.length === 0 ||
         engineNumber.length === 0 || yearOfBuilt.length === 0 || vehicleDrive.length === 0 ||
         countryOfOrigin.length === 0 || engineCapacity.length === 0 || carriageCapacity.length === 0 ||
         passengerCapacity.length === 0 || vehicleModel.length === 0 || vehicleBrandName.length === 0 ||
         vehicleType.length === 0 || vehicleColor.length === 0 || specificationStandardName.length === 0 ||
         declarationNumber.length === 0 || declarationDate.length === 0 || ownerCode.length === 0 ||
         ownerName.length === 0 || printRemarks.length === 0 ;
        
         if(isNotDataFilled){
            return
         }else{
            
        const cardata = {
            vccNo,
            vccGenerationDate,
            chassisNo,
            engineNumber,
            yearOfBuilt,
            vehicleDrive,
            countryOfOrigin,
            engineCapacity,
            carriageCapacity,
            passengerCapacity,
            vehicleModel,
            vehicleBrandName,
            vehicleType,
            vehicleColor,
            specificationStandardName,
            declarationNumber,
            declarationDate,
            ownerCode,
            ownerName,
            printRemarks,
        };
        console.log(cardata);

        fetch("https://vehicle-view-backend.vercel.app/api/vehicles", {
            method: 'POST',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(cardata)
        })
            .then((res) => {
                console.log(res);
                alert('car data save successfully')
                navgate('/')
            })
        }
    }

    return (
        <div>
            <div className="w-[800px]  bg-white m-auto shadow-lg border-t-4 border-purple-500 rounded-lg p-6 mt-10">
                <h1 className='text-center font-bold text-[25px]'>Add New Car</h1>
                <form className='flex flex-col' onSubmit={formsubmit}>
                    <label className='font-bold' htmlFor="vccNo">vccNo:</label>
                    <input type="text" id='vccNo' name='vccNo' value={vccNo} onChange={e => setVccNo(e.target.value)}
                         />
                    {vccNo.length === 0 && validation && <span className='text-red-700'>Please Enter your vccNo</span>}

                    <label className='font-bold' htmlFor="vccGenerationDate">vccGenerationDate:</label>
                    <input type="date" id='vccGenerationDate' name='vccGenerationDate' value={vccGenerationDate} onChange={e => setVccGenerationDate(e.target.value)}
                         />
                    {vccGenerationDate.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="chassisNo">chassisNo:</label>
                    <input type="text" id='chassisNo' name='chassisNo' value={chassisNo} onChange={e => setChassisNo(e.target.value)}
                         />
                    {chassisNo.length === 0 && validation && <span className='text-red-700'>Please Enter your chassisNo</span>}

                    <label className='font-bold' htmlFor="">engineNumber:</label>
                    <input type="text" id='engineNumber' name='engineNumber' value={engineNumber} onChange={e => setEngineNumber(e.target.value)}
                         />
                    {engineNumber.length === 0 && validation && <span className='text-red-700'>Please Enter your engineNumber</span>}

                    <label className='font-bold' htmlFor="">yearOfBuilt:</label>
                    <input type="text" id='yearOfBuilt' name='yearOfBuilt' value={yearOfBuilt} onChange={e => setYearOfBuilt(e.target.value)}
                         />
                    {yearOfBuilt.length === 0 && validation && <span className='text-red-700'>Please Enter your yearOfBuilt</span>}

                    <label className='font-bold' htmlFor="vehicleDrive">vehicleDrive:</label>
                    <input type="text" id='vehicleDrive' name='vehicleDrive' yearO value={vehicleDrive} onChange={e => setVehicleDrive(e.target.value)}
                         />
                    {vehicleDrive.length === 0 && validation && <span className='text-red-700'>Please Enter your vehicleDrive</span>}

                    <label className='font-bold' htmlFor="countryOfOrigin">countryOfOrigin:</label>
                    <input type="text" id='countryOfOrigin' name='countryOfOrigin' value={countryOfOrigin} onChange={e => setCountryOfOrigin(e.target.value)}
                         />
                    {countryOfOrigin.length === 0 && validation && <span className='text-red-700'>Please Enter your countryOfOrigin</span>}

                    <label className='font-bold' htmlFor="engineCapacity">engineCapacity:</label>
                    <input type="text" id='engineCapacity' name='engineCapacity' value={engineCapacity} onChange={e => setEngineCapacity(e.target.value)}
                         />
                    {engineCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your engineCapacity</span>}

                    <label className='font-bold' htmlFor="carriageCapacity">carriageCapacity:</label>
                    <input type="text" id='carriageCapacity' name='carriageCapacity' value={carriageCapacity} onChange={e => setCarriageCapacity(e.target.value)}
                         />
                    {carriageCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your carriageCapacity</span>}

                    <label className='font-bold' htmlFor="">passengerCapacity:</label>
                    <input type="text" id='passengerCapacity' name='passengerCapacity' value={passengerCapacity} onChange={e => setPassengerCapacity(e.target.value)}
                         />
                    {passengerCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your passengerCapacity</span>}

                    <label className='font-bold' htmlFor="vehicleModel">vehicleModel:</label>
                    <input type="text" id='vehicleModel' name='vehicleModel' value={vehicleModel} onChange={e => setVehicleModel(e.target.value)}
                         />
                    {vehicleModel.length === 0 && validation && <span className='text-red-700'>Please Enter your vehicleModel</span>}

                    <label className='font-bold' htmlFor="">vehicleBrandName:</label>
                    <input type="text" id='vehicleBrandName' name='phovehicleBrandNamene' value={vehicleBrandName} onChange={e => setVehicleBrandName(e.target.value)}
                         />
                    {vehicleBrandName.length === 0 && validation && <span className='text-red-700'>Please Enter your vehicleBrandName</span>}

                    <label className='font-bold' htmlFor="vehicleType">vehicleType:</label>
                    <input type="text" id='vehicleType' name='vehicleType' value={vehicleType} onChange={e => setVehicleType(e.target.value)}
                         />
                    {vehicleType.length === 0 && validation && <span className='text-red-700'>Please Enter your vehicleType</span>}

                    <label className='font-bold' htmlFor="vehicleColor">vehicleColor:</label>
                    <input type="text" id='vehicleColor' name='vehicleColor' value={vehicleColor} onChange={e => setVehicleColor(e.target.value)}
                         />
                    {vehicleColor.length === 0 && validation && <span className='text-red-700'>Please Enter your vehicleColor</span>}

                    <label className='font-bold' htmlFor="">specificationStandardName:</label>
                    <input type="text" id='specificationStandardName' name='specificationStandardName' value={specificationStandardName} onChange={e => setSpecificationStandardName(e.target.value)}
                         />
                    {specificationStandardName.length === 0 && validation && <span className='text-red-700'>Please Enter your specificationStandardName</span>}

                    <label className='font-bold' htmlFor="">declarationNumber:</label>
                    <input type="text" id='declarationNumber' name='declarationNumber' value={declarationNumber} onChange={e => setDeclarationNumber(e.target.value)}
                         />
                    {declarationNumber.length === 0 && validation && <span className='text-red-700'>Please Enter your declarationNumber</span>}

                    <label className='font-bold' htmlFor="declarationDate">declarationDate:</label>
                    <input type="date" id='declarationDate' name='phodeclarationDatene' value={declarationDate} onChange={e => setDeclarationDate(e.target.value)}
                         />
                    {declarationDate.length === 0 && validation && <span className='text-red-700'>Please Enter your declarationDate</span>}

                    <label className='font-bold' htmlFor="ownerCode">ownerCode:</label>
                    <input type="text" id='ownerCode' name='ownerCode' value={ownerCode} onChange={e => setOwnerCode(e.target.value)}
                         />
                    {ownerCode.length === 0 && validation && <span className='text-red-700'>Please Enter your ownerCode</span>}

                    <label className='font-bold' htmlFor="">ownerName:</label>
                    <input type="text" id='' name='ownerName' value={ownerName} onChange={e => setOwnerName(e.target.value)}
                         />
                    {ownerName.length === 0 && validation && <span className='text-red-700'>Please Enter your ownerName</span>}

                    <label className='font-bold' htmlFor="">printRemarks:</label>
                    <input type="text" id='printRemarks' name='printRemarks' value={printRemarks} onChange={e => setPrintRemarks(e.target.value)}
                         />
                    {printRemarks.length === 0 && validation && <span className='text-red-700'>Please Enter your printRemarks</span>}

                    <div className='mt-4'>
                        <button onClick={()=>setValidation(true)} className="bg-purple-500 p-2 px-5 rounded-[5px] text-white font-bold">Save</button>
                        <Link to="/" className="bg-red-500 p-2 px-5 rounded-[5px] text-white ml-3 font-bold">Back</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Carcreate