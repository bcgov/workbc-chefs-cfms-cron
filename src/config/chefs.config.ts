import { AxiosInstance } from "axios"

const axios = require("axios")

const chefsBaseUrl = process.env.CHEFS_API_URL || ""

export const chefsApi: AxiosInstance = axios.create({
    baseURL: chefsBaseUrl
})

export default chefsApi
