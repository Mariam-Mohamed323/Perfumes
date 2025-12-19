import { Link } from "react-router-dom";
import "./Cart.css";
import { AiOutlineClose } from "react-icons/ai";

function Cart({ cart, setCart }) {


  const incQty = (product) => {
    const updatedCart = cart.map((curElm) => {
      if (curElm.id === product.id) {
        return { ...curElm, quantity: curElm.quantity + 1 };
      }
      return curElm;
    });
    setCart(updatedCart);
  };

  // Decrease Quantity of cart product
  const decQty = (product) => {
    const updatedCart = cart.map((curElm) => {
      if (curElm.id === product.id) {
        return { ...curElm, quantity: curElm.quantity - 1 };
      }
      return curElm;
    });
    setCart(updatedCart);
  };


  // Removing cart product
  const removeProduct =(product)=>{
    const exist = cart.find((x)=>{
      return x.id===product.id
    })
    if (exist.quantity > 0) {
      setCart(cart.filter((curElm)=>{
        return curElm.id !== product.id
      }))
    }
  }


  // Total Price
  const total = cart.reduce((price, item)=> price+item.quantity*item.price, 0)
  return (
    <div className="cart">
      <h3>#cart</h3>
      {cart.length === 0 ? (
        <div className="empty_cart">
          <h2>Your Shopping cart is empty</h2>
          <Link to="/shop">
            <button>Shop Now</button>
          </Link>
        </div>
      ) : (
        <div className="container">
          {cart.map((curElm) => (
            <div className="box" key={curElm.id}>
              <div className="img_box">
                <img src={curElm.image} alt={curElm.name} />
              </div>
              <div className="detail">
                <div className="info">
                  <h4>{curElm.cat}</h4>
                  <h3>{curElm.Name}</h3>
                  <p>Price: ${curElm.price}</p>
                  <p>Total: ${curElm.price * curElm.quantity}</p>
                </div>
                <div className="quantity">
                  <button onClick={() => incQty(curElm)}>+</button>
                  <input type="number" value={curElm.quantity} />
                  <button onClick={() => decQty(curElm)}>-</button>
                </div>
                <div className="icon">
                  <li onClick={()=>removeProduct(curElm)}>
                    <AiOutlineClose />
                  </li>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="bottom">
        {
          cart.length > 0 && 
          <>
          <div className="total">
            <h4>Sub Total: ${total}</h4>
          </div>
          <button>checkout</button>
          </>
        }
      </div>
    </div>
  );
}

export default Cart;
