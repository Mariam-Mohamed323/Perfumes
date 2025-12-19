import { useEffect, useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";
import HomeProduct from "./Home_product";
import { FaEye, FaHeart, FaFacebookF } from "react-icons/fa";
import {
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaCartShopping,
} from "react-icons/fa6";

function Home({ addToCart }) {
  // Product category
  const [newProduct, setNewProduct] = useState([]);
  const [featuredProduct, setFeaturedProduct] = useState([]);
  const [topProduct, setTopProduct] = useState([]);
  // Trending Product
  const [trendingProduct, setTrendingProduct] = useState(HomeProduct);

  // filter of trending product
  const filterCate = (x) => {
    const filterProduct = HomeProduct.filter((curElm) => {
      return curElm.type === x;
    });
    setTrendingProduct(filterProduct);
  };

  // All Trending Product
  const allTrendingProduct = () => {
    setTrendingProduct(HomeProduct);
  };

  // Product Type
  useEffect(() => {
    productCategory();
  }, []);

  const productCategory = () => {
    // New Product
    const newCategory = HomeProduct.filter((x) => {
      return x.type === "new";
    });
    setNewProduct(newCategory);

    // Featured Product
    const featuredCategory = HomeProduct.filter((x) => {
      return x.type === "featured";
    });
    setFeaturedProduct(featuredCategory);

    // Top Product
    const topCategory = HomeProduct.filter((x) => {
      return x.type === "top";
    });
    setTopProduct(topCategory);
  };
  return (
    <>
      <div className="home">
        <div className="top_banner">
          <div className="content">
            <h3>Luxury Fragrances</h3>
            <h2>Exquisite Perfumes</h2>
            <p>30% off on your first order</p>
            <Link to="/shop" className="link">
              Shop Now
            </Link>
          </div>
        </div>
        <div className="trending">
          <div className="container">
            <div className="left_box">
              <div className="header">
                <div className="heading">
                  <h2 onClick={() => allTrendingProduct()}>trending product</h2>
                </div>
                <div className="cate">
                  <h3 onClick={() => filterCate("new")}>New</h3>
                  <h3 onClick={() => filterCate("featured")}>Featured</h3>
                  <h3 onClick={() => filterCate("top")}>top selling</h3>
                </div>
              </div>
              <div className="products">
                <div className="container">
                  {trendingProduct.map((curElm) => {
                    return (
                      <>
                        <div className="box">
                          <div className="img_box">
                            <img src={curElm.image} alt="" />
                            <div className="icon">
                              <div className="icon_box">
                                <FaEye />
                              </div>
                              <div className="icon_box">
                                <FaHeart />
                              </div>
                            </div>
                          </div>
                          <div className="info">
                            <h3>{curElm.Name}</h3>
                            <p>${curElm.price}</p>
                            <button className="btn" onClick={()=>addToCart(curElm)}> Add To Cart</button>
                          </div>
                        </div>
                      </>
                    );
                  })}
                </div>
                <button>Show More</button>
              </div>
            </div>
            <div className="right_box">
              <div className="right_container">
                <div className="testimonial">
                  <div className="head">
                    <h3>our testimonial</h3>
                  </div>
                  <div className="detail">
                    <div className="img_box">
                      <img src="public/image/client.jpg" alt="testimonial" />
                    </div>
                    <div className="info">
                      <h3>stephan robot</h3>
                      <h4>web designer</h4>
                      <p>
                        Duis faucbus enim vitae nunc molesite, nec facilicic
                        arcu pulvinar nullam mattisr nullam mattis
                      </p>
                    </div>
                  </div>
                </div>
                <div className="newsletter">
                  <div className="head">
                    <h3>newsletter</h3>
                  </div>
                  <div className="form">
                    <p>join our malling list</p>
                    <input
                      type="email"
                      placeholder="E-mail"
                      autoComplete="off"
                    />
                    <button>subscribe</button>
                    <div className="icon_box">
                      <div className="icon">
                        <FaFacebookF />
                      </div>
                      <div className="icon">
                        <FaXTwitter />
                      </div>
                      <div className="icon">
                        <FaInstagram />
                      </div>
                      <div className="icon">
                        <FaYoutube />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="banners">
          <div className="container">
            <div className="left_box">
              <div className="box">
                <img src="public/image/banner1.jpg" alt="banner" />
              </div>
              <div className="box">
                <img src="public/image/banner2.jpg" alt="banner" />
              </div>
            </div>
            <div className="right_box">
              <div className="top">
                <img src="public/image/banner3.jpg" alt="" />
                <img src="public/image/banner4.jpg" alt="" />
              </div>
              <div className="bottom">
                <img src="public/image/banner5.jpg" height="404px" alt="" />
              </div>
            </div>
          </div>
        </div>
        <div className="product_type">
          <div className="container">
            <div className="box">
              <div className="header">
                <h2>New Product</h2>
              </div>
              {newProduct.map((curElm) => {
                return (
                  <>
                    <div className="productbox">
                      <div className="img-box">
                        <img
                          src={curElm.image}
                          width="190px"
                          height="190px"
                          alt=""
                        />
                      </div>
                      <div className="detail">
                        <h3>{curElm.Name}</h3>
                        <p>$ {curElm.price}</p>
                        <div className="icon">
                          <button>
                            <FaEye />
                          </button>
                          <button>
                            <FaHeart />
                          </button>
                          <button onClick={() => addToCart(curElm)}>
                            <FaCartShopping />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
            <div className="box">
              <div className="header">
                <h2>Featured Product</h2>
              </div>
              {featuredProduct.map((curElm) => {
                return (
                  <>
                    <div className="productbox">
                      <div className="img-box">
                        <img
                          src={curElm.image}
                          width="190px"
                          height="190px"
                          alt=""
                        />
                      </div>
                      <div className="detail">
                        <h3>{curElm.Name}</h3>
                        <p>$ {curElm.price}</p>
                        <div className="icon">
                          <button>
                            <FaEye />
                          </button>
                          <button>
                            <FaHeart />
                          </button>
                          <button>
                            <FaCartShopping />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
            <div className="box">
              <div className="header">
                <h2>Top Product</h2>
              </div>
              {topProduct.map((curElm) => {
                return (
                  <>
                    <div className="productbox">
                      <div className="img-box">
                        <img
                          src={curElm.image}
                          width="190px"
                          height="190px"
                          alt=""
                        />
                      </div>
                      <div className="detail">
                        <h3>{curElm.Name}</h3>
                        <p>$ {curElm.price}</p>
                        <div className="icon">
                          <button>
                            <FaEye />
                          </button>
                          <button>
                            <FaHeart />
                          </button>
                          <button>
                            <FaCartShopping />
                          </button>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
