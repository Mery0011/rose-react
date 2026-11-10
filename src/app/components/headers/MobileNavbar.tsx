import { useEffect, useState } from "react";
import { Button, Drawer, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import MenuIcon from "@mui/icons-material/Menu";
import { NavLink, useLocation } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";
import { useGlobals } from "../../hooks/useGlobals";
import Basket from "./Basket";
import "../../../css/mobile-navbar.css";

export const MOBILE_NAV_QUERY = "(max-width: 899.95px)";

interface MobileNavbarProps {
  cartItems: CartItem[];
  onAdd: (item: CartItem) => void;
  onRemove: (item: CartItem) => void;
  onDelete: (item: CartItem) => void;
  onDeleteAll: () => void;
  setSignupOpen: (open: boolean) => void;
  setLoginOpen: (open: boolean) => void;
  handleLogoutRequest: () => void;
}

export default function MobileNavbar(props: MobileNavbarProps) {
  const [open, setOpen] = useState(false);
  const { authMember } = useGlobals();
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`rose-mobile-navbar ${pathname === "/" ? "home-navbar" : "other-navbar"}`}>
      <div className="rose-mobile-navbar__bar">
        <NavLink exact to="/" aria-label="Rose Coffee home" className="rose-mobile-navbar__brand">
          <img src="/icons/rose-logo.svg" alt="Rose Coffee" />
        </NavLink>
        <div className="rose-mobile-navbar__actions">
          <Basket cartItems={props.cartItems} onAdd={props.onAdd} onRemove={props.onRemove}
            onDelete={props.onDelete} onDeleteAll={props.onDeleteAll} mobile />
          <IconButton aria-label="Open navigation menu" aria-expanded={open}
            aria-controls={open ? "rose-mobile-navigation" : undefined}
            onClick={() => setOpen(true)}>
            <MenuIcon />
          </IconButton>
        </div>
      </div>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}
        PaperProps={{ className: "rose-mobile-drawer" }}>
        <div className="rose-mobile-drawer__heading">
          <span>Menu</span>
          <IconButton aria-label="Close navigation menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </div>
        <nav id="rose-mobile-navigation" aria-label="Mobile navigation">
          <NavLink exact to="/" activeClassName="is-active" onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/products" activeClassName="is-active" onClick={() => setOpen(false)}>Products</NavLink>
          {authMember && <>
            <NavLink to="/orders" activeClassName="is-active" onClick={() => setOpen(false)}>Order</NavLink>
            <NavLink to="/member-page" activeClassName="is-active" onClick={() => setOpen(false)}>My Page</NavLink>
          </>}
          <NavLink to="/help" activeClassName="is-active" onClick={() => setOpen(false)}>Help</NavLink>
        </nav>
        <div className="rose-mobile-drawer__account">
          {authMember ? <>
            <p>{authMember.memberNick}</p>
            <Button fullWidth variant="outlined" onClick={() => {
              setOpen(false);
              props.handleLogoutRequest();
            }}>Logout</Button>
          </> : <>
            <Button fullWidth variant="contained" onClick={() => {
              setOpen(false);
              props.setLoginOpen(true);
            }}>Login</Button>
            <Button fullWidth variant="outlined" onClick={() => {
              setOpen(false);
              props.setSignupOpen(true);
            }}>Sign up</Button>
          </>}
        </div>
      </Drawer>
    </header>
  );
}
