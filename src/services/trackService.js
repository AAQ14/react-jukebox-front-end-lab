import axios from "axios"

const baseURL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/tracks`

const getAllTracks = async() => {
    try {
        console.log(baseURL)
        const res = await axios.get(baseURL)
        return res.data
    } catch (err) {
        return (err)
    }
} 
 

const create = async (data) => {
    try {
       const url = `${baseURL}/add`
       const res = await axios.post(url, data)
       return res
    } catch (err) {
        return (err)
    }
}

const trackDetails = async(id) => {
    try {
        const url = `${baseURL}/${id}`
        const res = await axios.get(url)
        return res.data
    } catch (err) {
        console.log(err)
    }
}

const update = async(id, data) => {
    try {
        const url = `${baseURL}/${id}`
        const res = await axios.put(url, data)
        return res
    } catch (err) {
        console.log(err)
    }
}

const deleteTrack = async(id)=>{
    try {
        const url = `${baseURL}/${id}`
        const res = await axios.delete(url)
        return res
    } catch (err) {
        console.log(err)
    }
}
export {
    getAllTracks,
    create,
    trackDetails,
    update,
    deleteTrack
}