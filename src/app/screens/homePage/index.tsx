import React, { useEffect } from "react";
import Statistics from "./Statistics";
import NewCoffee from "./NewCoffee";
import Advertisement from "./Advertisement";
import ActiveUsers from "./LoyalGuests";
import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setNewCoffee, setPopularCoffee, setTopUsers } from "./slice";
import { Product } from "../../../lib/types/product";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";
import "../../../css/home.css"
import "../../../css/mobile-home.css";
import { Member } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import PopularCoffee from "./PopularCoffee";
import LoyalGuests from "./LoyalGuests";


//**REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
    setPopularCoffee: (data: Product[]) => dispatch(setPopularCoffee(data)),
    setNewCoffee: (data: Product[]) => dispatch(setNewCoffee(data)),
    setTopUsers: (data: Member[]) => dispatch(setTopUsers(data))
});

export default function HomePage() {
    const { setPopularCoffee, setNewCoffee, setTopUsers } = actionDispatch(useDispatch());


    useEffect(() => {
        //Backend server data fetch => Data
        const product = new ProductService();
        product
            .getProducts({
                page: 1,
                limit: 4,
                order: "productViews",
                productCollection: ProductCollection.COFFEE,
            })
            .then((data) => {
                setPopularCoffee(data);
            })
            .catch((err) => console.log(err));

        product
            .getProducts({
                page: 1,
                limit: 4,
                order: "createdAt",
                //productCollection: ProductCollection.COFFEE,
            })
            .then((data) => { setNewCoffee(data); })
            .catch((err) => console.log(err));

        const member = new MemberService();
        member
            .getTopUsers()
            .then((data) => setTopUsers(data))
            .catch((err) => console.log(err));

    }, []);

    return (

        <div className={"homepage"}>
            <Statistics />
            <PopularCoffee />
            <NewCoffee />
            <Advertisement />
            <LoyalGuests />
        </div>
    );
}
