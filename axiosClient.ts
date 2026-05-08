import axios from 'axios'

axios.defaults.withCredentials = true
axios.defaults.withXSRFToken = true

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL
})

export default axiosClient
