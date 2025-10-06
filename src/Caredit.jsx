import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'

const Caredit = () => {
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
    const { carid } = useParams()
    console.log(carid);

    useEffect(() => {
        fetch("https://vehicle-view-backend.vercel.app/api/vehicles/" + carid,)
            .then((res) => res.json())
            .then((data) => {
                console.log(data);
                
        setVccNo(data.vccNo)
        setVccGenerationDate(data.vccGenerationDate)
        setChassisNo(data.chassisNo)
        setEngineNumber(data.engineNumber)
        setYearOfBuilt(data.yearOfBuilt)
        setVehicleDrive(data.vehicleDrive)
        setCountryOfOrigin(data.countryOfOrigin)
        setEngineCapacity(data.engineCapacity)
        setCarriageCapacity(data.carriageCapacity)
        setPassengerCapacity(data.passengerCapacity)
        setVehicleModel(data.vehicleModel)
        setVehicleBrandName(data.vehicleBrandName)
        setVehicleType(data.vehicleType)
        setVehicleColor(data.vehicleColor)
        setSpecificationStandardName(data.specificationStandardName)
        setDeclarationNumber(data.declarationNumber)
        setDeclarationDate(data.declarationDate)
        setOwnerCode(data.ownerCode) 
        setOwnerName(data.ownerName)
        setPrintRemarks(data.printRemarks)
            })
        
    }, [])

    function formsubmit(e) {
        e.preventDefault()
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

        fetch("https://vehicle-view-backend.vercel.app/api/vehicles/" + carid, {
            method: 'PUT',
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(cardata)

        })
            .then((res) => {
                console.log(res);
                alert('data Update successfully')
                navgate('/')
            })
    }
    return (
        <div>
            <div className="w-[800px]  bg-white m-auto shadow-lg border-t-4 border-purple-500 rounded-lg p-6 mt-10">
                <h1 className='text-center font-bold text-[25px]'>Adit Car Details</h1>
                <form className='flex flex-col' onSubmit={formsubmit}>
                    <label className='font-bold' htmlFor="vccNo">vccNo:</label>
                    <input type="text" id='vccNo' name='vccNo' required value={vccNo} onChange={e => setVccNo(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vccNo.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="vccGenerationDate">vccGenerationDate:</label>
                    <input type="date" id='vccGenerationDate' name='vccGenerationDate' required value={vccGenerationDate} onChange={e => setVccGenerationDate(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vccGenerationDate.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="chassisNo">chassisNo:</label>
                    <input type="text" id='chassisNo' name='chassisNo' required value={chassisNo} onChange={e => setChassisNo(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {chassisNo.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">engineNumber:</label>
                    <input type="text" id='engineNumber' name='engineNumber' required value={engineNumber} onChange={e => setEngineNumber(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {engineNumber.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">yearOfBuilt:</label>
                    <input type="text" id='yearOfBuilt' name='yearOfBuilt' required value={yearOfBuilt} onChange={e => setYearOfBuilt(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {yearOfBuilt.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="vehicleDrive">vehicleDrive:</label>
                    <input type="text" id='vehicleDrive' name='vehicleDrive' yearOfrequired value={vehicleDrive} onChange={e => setVehicleDrive(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vehicleDrive.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="countryOfOrigin">countryOfOrigin:</label>
                    <input type="text" id='countryOfOrigin' name='countryOfOrigin' required value={countryOfOrigin} onChange={e => setCountryOfOrigin(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {countryOfOrigin.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="engineCapacity">engineCapacity:</label>
                    <input type="text" id='engineCapacity' name='engineCapacity' required value={engineCapacity} onChange={e => setEngineCapacity(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {engineCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="carriageCapacity">carriageCapacity:</label>
                    <input type="text" id='carriageCapacity' name='carriageCapacity' required value={carriageCapacity} onChange={e => setCarriageCapacity(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {carriageCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">passengerCapacity:</label>
                    <input type="text" id='passengerCapacity' name='passengerCapacity' required value={passengerCapacity} onChange={e => setPassengerCapacity(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {passengerCapacity.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="vehicleModel">vehicleModel:</label>
                    <input type="text" id='vehicleModel' name='vehicleModel' required value={vehicleModel} onChange={e => setVehicleModel(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vehicleModel.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">vehicleBrandName:</label>
                    <input type="text" id='vehicleBrandName' name='phovehicleBrandNamene' required value={vehicleBrandName} onChange={e => setVehicleBrandName(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vehicleBrandName.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="vehicleType">vehicleType:</label>
                    <input type="text" id='vehicleType' name='vehicleType' required value={vehicleType} onChange={e => setVehicleType(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vehicleType.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="vehicleColor">vehicleColor:</label>
                    <input type="text" id='vehicleColor' name='vehicleColor' required value={vehicleColor} onChange={e => setVehicleColor(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {vehicleColor.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">specificationStandardName:</label>
                    <input type="text" id='specificationStandardName' name='specificationStandardName' required value={specificationStandardName} onChange={e => setSpecificationStandardName(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {specificationStandardName.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">declarationNumber:</label>
                    <input type="text" id='declarationNumber' name='declarationNumber' required value={declarationNumber} onChange={e => setDeclarationNumber(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {declarationNumber.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="declarationDate">declarationDate:</label>
                    <input type="date" id='declarationDate' name='phodeclarationDatene' required value={declarationDate} onChange={e => setDeclarationDate(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {declarationDate.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="ownerCode">ownerCode:</label>
                    <input type="text" id='ownerCode' name='ownerCode' required value={ownerCode} onChange={e => setOwnerCode(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {ownerCode.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">ownerName:</label>
                    <input type="text" id='' name='ownerName' required value={ownerName} onChange={e => setOwnerName(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {ownerName.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <label className='font-bold' htmlFor="">printRemarks:</label>
                    <input type="text" id='printRemarks' name='printRemarks' required value={printRemarks} onChange={e => setPrintRemarks(e.target.value)}
                        onMouseDown={() => setValidation(true)} />
                    {printRemarks.length === 0 && validation && <span className='text-red-700'>Please Enter your vccGenerationDate</span>}

                    <div className='mt-4'>
                        <button className="bg-purple-500 p-2 px-5 rounded-[5px] text-white font-bold">Update</button>
                        <Link to="/" className="bg-red-500 p-2 px-5 rounded-[5px] text-white ml-3 font-bold">Back</Link>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Caredit
