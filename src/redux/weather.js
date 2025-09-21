
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const APIKEY = "ab2f68eb64764092871172218250808"
const Base_URL = "http://api.weatherapi.com/v1"

export const fetchForecastByCity = createAsyncThunk(
    "weather/fetchForecastByCity",
    async (city)=> {
        const response = await axios.get(`${Base_URL}/forecast.json?key=${APIKEY}&q=${city}&days=5`);
        return response.data;
    }
)

const weatherSlice = createSlice({
    name:"weather",
    initialState:{
        forecast:{},
        status:"idle",
        error:null
 },
   
   reducers:{},
    extraReducers: (builder) => {
     builder.addCase(fetchForecastByCity.fulfilled, (state, action) => {
        state.forecast = action.payload;
     });
    }
})

export default weatherSlice.reducer;