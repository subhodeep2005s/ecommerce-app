import axios from "axios";

// const LOCAL_API_URL = Platform.select({
//     // android: "http://192.168.1.5:3000/api",
//     // ios: "http://192.168.1.5:3000/api",
//     // default: "http://192.168.1.5:3000/api",
//     android: "https://ecommerce-app-pied-five.vercel.app/api",
//     ios: "https://ecommerce-app-pied-five.vercel.app/api",
//     default: "https://ecommerce-app-pied-five.vercel.app/api",
// });

const api = axios.create({ baseURL: "https://ecommerce-app-pied-five.vercel.app/api" });

export default api;
