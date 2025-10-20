import axios from "axios";
import Constants from "expo-constants";
import * as SecureStore from "expo-secure-store";

const API_URL=Constants.expoConfig?.extra?.AUTH_API_URL


const authApi = axios.create({
  baseURL: API_URL, 
  withCredentials: true, 
});

authApi.interceptors.request.use(async (config) => {
    const token = await SecureStore.getItemAsync("jwtToken");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    console.log('Response error:', error);
    if (error.response?.status === 401) {
      try {
        console.log('Token expired, refreshing token api called ...');
        const refreshResponse = await axios.post(`${API_URL}/refresh-token`, {}, {
          withCredentials: true,
        });
        console.log('New token recived successfully :')
        const newToken = refreshResponse.data.jwtToken;


        await SecureStore.setItemAsync("jwtToken", newToken);
        console.log('New token set:', newToken);

        // Retry original request
        const config = error.config;
        config.headers["Authorization"] = `Bearer ${newToken}`;
        return authApi(config);
      } catch (refreshError) {
        // Refresh failed, logout or redirect to login
        await SecureStore.deleteItemAsync("jwtToken");
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export default authApi;