import { tryCatch } from "@/utils/utils"
import axios from "axios"
import { FormEvent, useCallback, useState } from "react"

const BookingForm = () => {

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string|null>(null)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    billingAddress: "",
  })

  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault()
    
    setLoading(true)
    setError(null)

    const [, error] = await tryCatch(axios.post("/api/bookings", formData))
    
    if(!error) alert("Booking confirmed!")
    if(error) setError(error?.message || "Failed to submit booking.")

    setLoading(false)

  }, [formData])



return (  <div className="p-6 bg-white rounded-lg shadow-md">
    <h2 className="text-xl font-semibold">Contact Detail</h2>
    <form>
      {/* Contact Information */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label>First Name</label>
          <input type="text" onChange={e => setFormData(data => ({...data, firstName: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
        <div>
          <label>Last Name</label>
          <input type="text" onChange={e => setFormData(data => ({...data, lastName: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label>Email</label>
          <input type="email"  onChange={e => setFormData(data => ({...data, email: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
        <div>
          <label>Phone Number</label>
          <input type="text" onChange={e => setFormData(data => ({...data, phoneNumber: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
      </div>

      {/* Payment Information */}
      <h2 className="mt-6 text-xl font-semibold">Pay with</h2>
      <div className="mt-4">
        <label>Card Number</label>
        <input type="text" onChange={e => setFormData(data => ({...data, cardNumber: e.target.value}))} className="w-full p-2 mt-2 border" />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label>Expiration Date</label>
          <input type="text" onChange={e => setFormData(data => ({...data, expirationDate: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
        <div>
          <label>CVV</label>
          <input type="text" onChange={e => setFormData(data => ({...data, cvv: e.target.value}))} className="w-full p-2 mt-2 border" />
        </div>
      </div>

      {/* Billing Address */}
      <h2 className="mt-6 text-xl font-semibold">Billing Address</h2>
      <div className="mt-4">
        <label>Street Address</label>
        <input type="text" onChange={e => setFormData(data => ({...data, billingAddress: e.target.value}))} className="w-full p-2 mt-2 border" />
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label>City</label>
          <input type="text" className="w-full p-2 mt-2 border" />
        </div>
        <div>
          <label>State</label>
          <input type="text" className="w-full p-2 mt-2 border" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div>
          <label>Zip Code</label>
          <input type="text" className="w-full p-2 mt-2 border" />
        </div>
        <div>
          <label>Country</label>
          <input type="text" className="w-full p-2 mt-2 border" />
        </div>
      </div>


      <button type="submit" disabled={loading} className="w-full px-4 py-2 mt-6 text-white bg-green-500 rounded-md">
       {loading ? "Processing":"Confirm & Pay"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  </div>)
}

export default BookingForm;