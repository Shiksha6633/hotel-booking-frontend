
import React, { useEffect, useState } from "react"
import { getRoomById, updateRoom } from "../utils/ApiFunctions"
import { Link, useParams } from "react-router-dom"

const EditRoom = () => {
  const [room, setRoom] = useState({
    roomType: "",
    roomPrice: "",
    photo: null // File only
  })

  const [imagePreview, setImagePreview] = useState("") // Base64 or URL for display only
  const [successMessage, setSuccessMessage] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const { roomId } = useParams()

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        const roomData = await getRoomById(roomId)
        setRoom({
          roomType: roomData.roomType,
          roomPrice: roomData.roomPrice,
          photo: null // never store Base64 here
        })
        setImagePreview(roomData.photo) // safe for preview only
      } catch (error) {
        console.error(error)
        setErrorMessage("Failed to fetch room details.")
      }
    }

    fetchRoom()
  }, [roomId])

  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0]
    if (selectedImage) {
      setRoom((prevRoom) => ({
        ...prevRoom,
        photo: selectedImage
      }))
      setImagePreview(URL.createObjectURL(selectedImage)) // ObjectURL for preview
    }
  }

  const handleInputChange = (event) => {
    const { name, value } = event.target
    setRoom((prevRoom) => ({
      ...prevRoom,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const success = await updateRoom(roomId, room)
      if (success) {
        setSuccessMessage("Room updated successfully!")
        const updatedRoomData = await getRoomById(roomId)
        setRoom({
          roomType: updatedRoomData.roomType,
          roomPrice: updatedRoomData.roomPrice,
          photo: null
        })
        setImagePreview(updatedRoomData.photo)
        setErrorMessage("")
      } else {
        setErrorMessage("Error updating room.")
      }
    } catch (error) {
      console.error(error)
      setErrorMessage(error.message || "Update failed.")
    }
  }

  const getSafeImageSrc = (preview) => {
    if (!preview) return ""
    if (preview.startsWith("data:image")) return preview
    if (/^[A-Za-z0-9+/=]+$/.test(preview) && preview.length > 100) {
      return `data:image/jpeg;base64,${preview}` // assume JPEG for Base64
    }
    if (preview.startsWith("/") || preview.startsWith("http")) return preview
    return preview // ObjectURL fallback
  }

  return (
    <div className="container mt-5 mb-5">
      <h3 className="text-center mb-5 mt-5">Edit Room</h3>
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          {successMessage && (
            <div className="alert alert-success" role="alert">
              {successMessage}
            </div>
          )}
          {errorMessage && (
            <div className="alert alert-danger" role="alert">
              {errorMessage}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="roomType" className="form-label hotel-color">
                Room Type
              </label>
              <input
                type="text"
                className="form-control"
                id="roomType"
                name="roomType"
                value={room.roomType}
                onChange={handleInputChange}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="roomPrice" className="form-label hotel-color">
                Room Price
              </label>
              <input
                type="number"
                className="form-control"
                id="roomPrice"
                name="roomPrice"
                value={room.roomPrice}
                onChange={handleInputChange}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="photo" className="form-label hotel-color">
                Photo
              </label>
              <input
                type="file"
                className="form-control"
                id="photo"
                name="photo"
                onChange={handleImageChange}
              />
              {imagePreview && (
                <img
                  src={getSafeImageSrc(imagePreview)}
                  alt="Room preview"
                  style={{ maxWidth: "400px", maxHeight: "400px", objectFit: "cover" }}
                  className="mt-3"
                />
              )}
            </div>

            <div className="d-grid gap-2 d-md-flex mt-2">
              <Link to={"/existing-rooms"} className="btn btn-outline-info ml-5" title="Go back to room list">
                Back
              </Link>
              <button type="submit" className="btn btn-outline-warning" title="Submit room update">
                Edit Room
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditRoom