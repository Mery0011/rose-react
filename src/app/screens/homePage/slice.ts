import { createSlice } from "@reduxjs/toolkit";
import { HomePageState } from "../../../lib/types/screen";

const initialState: HomePageState = {
    popularCoffee: [],
    newCoffee: [],
    topUsers: [],
};

const homePageSlice = createSlice({
    name: "homePage",
    initialState,
    reducers: {
        setPopularCoffee: (state, action) => {
            state.popularCoffee = action.payload;
        },
        setNewCoffee: (state, action) => {
            state.newCoffee = action.payload;
        },
        setTopUsers: (state, action) => {
            state.topUsers = action.payload;
        },
    },
});

export const { setPopularCoffee, setNewCoffee, setTopUsers } =
    homePageSlice.actions;

const HomePageReducer = homePageSlice.reducer;
export default HomePageReducer;