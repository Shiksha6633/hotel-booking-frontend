import axios from "axios"

export const api = axios.create({
  baseURL: "http://localhost:9194"
})

// Attach token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
      console.log("✅ Token attached:", config.headers.Authorization)
    } else {
      console.warn("⚠️ No token found in localStorage")
    }
    return config
  },
  (error) => Promise.reject(error)
)

/* Add a new room to the database */
export async function addRoom(photo, roomType, roomPrice) {
  const formData = new FormData()
  if (photo instanceof File) {
    formData.append("photo", photo)
  }
  formData.append("roomType", roomType)
  formData.append("roomPrice", roomPrice)

  const response = await api.post("/rooms/add/new-room", formData)
  return response.status === 201
}

/* Get all room types */
export async function getRoomTypes() {
  const response = await api.get("/rooms/room/types")
  return response.data
}

/* Get all rooms */
export async function getAllRooms() {
  const response = await api.get("/rooms/all-rooms")
  return response.data
}

/* Delete a room by ID */
export async function deleteRoom(roomId) {
  const response = await api.delete(`/rooms/delete/room/${roomId}`)
  return response.data
}

/* Update a room */
export async function updateRoom(roomId, roomData) {
  const formData = new FormData()
  formData.append("roomType", roomData.roomType)
  formData.append("roomPrice", roomData.roomPrice)

  // ✅ Only send photo if it's a File
  if (roomData.photo instanceof File) {
    formData.append("photo", roomData.photo)
  }

  const response = await api.put(`/rooms/update/${roomId}`, formData)
  return response.status === 200
}

/* Get a room by ID */
export async function getRoomById(roomId) {
  const response = await api.get(`/rooms/room/${roomId}`)
  return response.data
}

/* Save a new booking */
export async function bookRoom(roomId, booking) {
  const response = await api.post(`/bookings/room/${roomId}/booking`, booking)
  return response.data
}

/* Get all bookings */
export async function getAllBookings() {
  const response = await api.get("/bookings/all-bookings")
  return response.data
}

/* Get booking by confirmation code */
export async function getBookingByConfirmationCode(confirmationCode) {
  const response = await api.get(`/bookings/confirmation/${confirmationCode}`)
  return response.data
}

/* Cancel a booking */
export async function cancelBooking(bookingId) {
  const response = await api.delete(`/bookings/booking/${bookingId}/delete`)
  return response.data
}

/* Get available rooms by date and type */
export async function getAvailableRooms(checkInDate, checkOutDate, roomType) {
  const response = await api.get(
    `/rooms/available-rooms?checkInDate=${checkInDate}&checkOutDate=${checkOutDate}&roomType=${roomType}`
  )
  return response.data
}

/* Register a new user */
export async function registerUser(registration) {
  const response = await api.post("/auth/register-user", registration)
  return response.data
}

/* Login a registered user */
export async function loginUser(login) {
  const response = await api.post("/auth/login", login)
  return response.data
}

/* Get user profile */
export async function getUserProfile(userId) {
  const response = await api.get(`/users/profile/${userId}`)
  return response.data
}

/* Delete a user */
export async function deleteUser(userId) {
  const response = await api.delete(`/users/delete/${userId}`)
  return response.data
}

/* Get a single user */
export async function getUser(userId) {
  const response = await api.get(`/users/${userId}`)
  return response.data
}

/* Get bookings by user ID */
export async function getBookingsByUserId(userId) {
  const response = await api.get(`/bookings/user/${userId}/bookings`)
  return response.data
}