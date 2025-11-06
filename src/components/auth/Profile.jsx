
import React, { useEffect, useState } from "react"
import { deleteUser, getBookingsByUserId, getUser } from "../utils/ApiFunctions"
import { useNavigate } from "react-router-dom"
import moment from "moment"

const Profile = () => {
    const [user, setUser] = useState(null)
    const [bookings, setBookings] = useState([])
    const [message, setMessage] = useState("")
    const [errorMessage, setErrorMessage] = useState("")
    const navigate = useNavigate()

    const userId = localStorage.getItem("userId")
    const token = localStorage.getItem("token")

    useEffect(() => {
        const fetchUser = async () => {
            if (!token || !userId) {
                navigate("/login")
                return
            }
            try {
                const userData = await getUser(userId)
                setUser(userData)
            } catch (error) {
                console.error("Error fetching user:", error.message)
                setErrorMessage("Session expired. Please log in again.")
                navigate("/login")
            }
        }
        fetchUser()
    }, [userId, token, navigate])

    useEffect(() => {
        const fetchBookings = async () => {
            if (!token || !userId) return
            try {
                const response = await getBookingsByUserId(userId)
                setBookings(response)
            } catch (error) {
                console.error("Error fetching bookings:", error.message)
                setErrorMessage("Failed to load bookings.")
            }
        }
        fetchBookings()
    }, [userId, token])

    const handleDeleteAccount = async () => {
        const confirmed = window.confirm(
            "Are you sure you want to delete your account? This action cannot be undone."
        )
        if (confirmed) {
            try {
                const response = await deleteUser(userId)
                setMessage(response.message || "Account deleted successfully.")
                localStorage.removeItem("token")
                localStorage.removeItem("userId")
                localStorage.removeItem("userRole")
                navigate("/")
                window.location.reload()
            } catch (error) {
                setErrorMessage(error.response?.data?.message || "Failed to delete account.")
            }
        }
    }

    return (
        <div className="container">
            {errorMessage && <p className="text-danger">{errorMessage}</p>}
            {message && <p className="text-success">{message}</p>}

            {user ? (
                <div className="card p-5 mt-5" style={{ backgroundColor: "whitesmoke" }}>
                    <h4 className="card-title text-center">User Information</h4>
                    <div className="card-body">
                        <div className="col-md-10 mx-auto">
                            <div className="card mb-3 shadow">
                                <div className="row g-0">
                                    <div className="col-md-2 d-flex justify-content-center align-items-center">
                                        <img
                                            src="https://themindfulaimanifesto.org/wp-content/uploads/2020/09/male-placeholder-image.jpeg"
                                            alt="Profile"
                                            className="rounded-circle"
                                            style={{ width: "150px", height: "150px", objectFit: "cover" }}
                                        />
                                    </div>
                                    <div className="col-md-10">
                                        <div className="card-body">
                                            <div className="form-group row">
                                                <label className="col-md-2 col-form-label fw-bold">ID:</label>
                                                <div className="col-md-10">
                                                    <p className="card-text">{user.id}</p>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-group row">
                                                <label className="col-md-2 col-form-label fw-bold">First Name:</label>
                                                <div className="col-md-10">
                                                    <p className="card-text">{user.firstName}</p>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-group row">
                                                <label className="col-md-2 col-form-label fw-bold">Last Name:</label>
                                                <div className="col-md-10">
                                                    <p className="card-text">{user.lastName}</p>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-group row">
                                                <label className="col-md-2 col-form-label fw-bold">Email:</label>
                                                <div className="col-md-10">
                                                    <p className="card-text">{user.email}</p>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-group row">
                                                <label className="col-md-2 col-form-label fw-bold">Roles:</label>
                                                <div className="col-md-10">
                                                    <ul className="list-unstyled">
                                                        {user.roles.map((role) => (
                                                            <li key={role.id} className="card-text">
                                                                {role.name}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <h4 className="card-title text-center">Booking History</h4>

                            {bookings.length > 0 ? (
                                <table className="table table-bordered table-hover shadow">
                                    <thead>
                                        <tr>
                                            <th>Booking ID</th>
                                            <th>Room ID</th>
                                            <th>Room Type</th>
                                            <th>Check In Date</th>
                                            <th>Check Out Date</th>
                                            <th>Confirmation Code</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map((booking) => (
                                            <tr key={booking.id}>
                                                <td>{booking.id}</td>
                                                <td>{booking.room.id}</td>
                                                <td>{booking.room.roomType}</td>
                                                <td>{moment(booking.checkInDate).format("MMM Do, YYYY")}</td>
                                                <td>{moment(booking.checkOutDate).format("MMM Do, YYYY")}</td>
                                                <td>{booking.bookingConfirmationCode}</td>
                                                <td className="text-success">On-going</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p>You have not made any bookings yet.</p>
                            )}

                            <div className="d-flex justify-content-center mt-4">
                                <button className="btn btn-danger btn-sm" onClick={handleDeleteAccount}>
                                    Close account
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            ) : (
                <p>Loading user data...</p>
            )}
        </div>
    )
}

export default Profile