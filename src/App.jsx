import Nav from "./components/Nav";
import { BrowserRouter } from "react-router-dom";
import Rout from "./components/Rout";
import Footer from "./components/Footer";
import HomeProduct from "./components/Home_product";
import {  useState } from "react";

function App() {
  // const location = useLocation();
  // useEffect(()=>{
  //   if(location.pathname === "/shop") {
  //     setShop(HomeProduct);
  //   }
  // } , [location])

  
  // Add To Cart
  const [cart, setCart]=useState([])

  // Shop Page product
  const [shop, setShop] = useState(HomeProduct);

  // Shop Search Filter
  const [search, setSearch] = useState("");

  // Shop category filter
  const Filter = (x) => {
    const cateFilter = HomeProduct.filter((product) => {
      return product.cat === x;
    });
    setShop(cateFilter);
  };

  const allCateFilter = () => {
    setShop(HomeProduct);
  };

  // Shop Search Filter
  const searchLength = (search || []).length === 0;
  const searchProduct = () => {
    if (searchLength) {
      alert("Please Search Something !");
      setShop(HomeProduct);
    } else {
      const searchFilter = HomeProduct.filter((x) => {
        return x.cat === search;
      });
      setShop(searchFilter);
    }
  };


const addToCart = (product) => {
  if (!Array.isArray(cart)) {
    console.error("cart is not an array:", cart);
    return;
  }

  const existingProduct = cart.find((item) => item.id === product.id);
  if (existingProduct) {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  } else {
    setCart((prevCart) => [...prevCart, { ...product, quantity: 1 }]);
  }
};
  return (
    <div>
      <BrowserRouter>
        <Nav
          search={search}
          setSearch={setSearch}
          searchProduct={searchProduct}
        />

        <Rout
        setCart = {setCart}
        cart={cart}
          shop={shop}
          Filter={Filter}
          allCateFilter={allCateFilter}
          addToCart={addToCart}
        />
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
