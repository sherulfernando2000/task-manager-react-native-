import axios from 'axios'

const api = axios.create({
    baseURL: process.env.EXPO_BASE_API_URL,    //"https://689db5b8ce755fe69789a534.mockapi.io/api/v1/"
    timeout: 10000
})

api.interceptors.request.use( async(config)=> {
    //example add token to header
    //config.headers.Authorization = 'Bearer ${token}'
    return config
}
)

export {api}
