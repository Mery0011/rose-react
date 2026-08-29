import { createSelector } from "reselect";
import { AppRootState } from "../../../lib/types/screen";

const selectHomePage = (state: AppRootState) => state.homePage;

export const retrievePopularCoffee = createSelector(
    selectHomePage,
    (HomePage) => HomePage.popularCoffee
);

export const retrieveNewCoffee = createSelector(
    selectHomePage,
    (HomePage) => HomePage.newCoffee
);

export const retrieveTopUsers = createSelector(
    selectHomePage,
    (HomePage) => HomePage.topUsers
);