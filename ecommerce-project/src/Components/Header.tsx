import { NavLink, useNavigate, useSearchParams } from "react-router";
import CartIcon from "../assets/images/icons/cart-icon.png";
import SearchIcon from "../assets/images/icons/search-icon.png";
import LogoWhite from "../assets/images/logo-white.png";
import MobileLogoWhite from "../assets/images/mobile-logo-white.png";
import "./Header.css";
import { useState } from "react";

type HeaderProps = {
  cart: {
    productId: string;
    quantity: number;
    deliveryOptionId: string;
  }[];
};
//when using react-router use <Link> instead of <a> coz <Link> = go to another page without reloading
export function Header({ cart }: HeaderProps) {
  const navigate = useNavigate();
  
  const [searchParams] = useSearchParams();
  const searchText = searchParams.get("search");
  const [search, setSearch] = useState(searchText || '');

  let totalQuantity = 0;

  cart.forEach((cartItem) => {
    totalQuantity += cartItem.quantity;
  });

  const searchProducts = () => {
    navigate(`/?search=${search}`);
  };

    const updateSearchInput = (event) => {
    setSearch(event.target.value);
  };
  
  return (
    <div className="header">
      <div className="left-section">
        <NavLink to="/" className="header-link">
          <img className="logo" src={LogoWhite} 
          data-testid="header-logo"
          />
          <img className="mobile-logo" src={MobileLogoWhite} 
          data-testid="header-mobile-logo"
          />
        </NavLink>
      </div>

      <div className="middle-section">
        <input className="search-bar" type="text" value={search} placeholder="Search" onChange={updateSearchInput} 
        data-testid="header-search-bar"
        />

        <button className="search-button" onClick={searchProducts}
        data-testid="header-search-button"
        >
          <img className="search-icon" src={SearchIcon} />
        </button>
      </div>

      <div className="right-section">
        <NavLink className="orders-link header-link" to="/orders"
        data-testid="header-orders-link"
        >
          <span className="orders-text">Orders</span>
        </NavLink>

        <NavLink className="cart-link header-link" to="/checkout"
        data-testid="header-cart-link"
        >
          <img className="cart-icon" src={CartIcon} />
          <div className="cart-quantity">{totalQuantity}</div>
          <div className="cart-text">Cart</div>
        </NavLink>
      </div>
    </div>
  );
}
