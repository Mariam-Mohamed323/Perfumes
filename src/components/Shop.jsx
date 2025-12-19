import { useState } from "react";
import "./Shop.css";
import { FaHeart, FaEye } from "react-icons/fa";
import { AiOutlineClose } from "react-icons/ai";

const Shop = ({ shop, Filter, allCateFilter, addToCart }) => {
  // Toggle Product Detail
  const [showDetail, setShowDetail] = useState(false);

  // Detail Page Data
  const [detail, setDetail] = useState([]);

  // Showing Detail Box
  const detailPage = (product) => {
    const detailData = [{ product }];
    const productDetail = detailData[0]["product"];
    // console.log(productDetail);
    setDetail(productDetail)
    setShowDetail(true);
  };

  const closeDetail = () => {
    setShowDetail(false);
  };
  return (
    <>
      {showDetail ? (
        <>
          <div className="product_detail">
            <button className="close_btn" onClick={closeDetail}>
              <AiOutlineClose />
            </button>
            <div className="container">
              <div className="img_box">
                <img src={detail.image} alt="" />
              </div>
              <div className="info">
                <h4># {detail.cat}</h4>
                <h2>{detail.Name}</h2>
                <p>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum
                  reprehenderit pariatur incidunt amet esse accusantium tempore
                  doloribus maxime in laborum.
                </p>
                <h3>${detail.price}</h3>
                <button onClick={() => addToCart(detail)}>Add To Cart</button>
              </div>
            </div>
          </div>
        </>
      ) : null}

      <div className="shop">
        <h2># shop</h2>
        <p>Home . shop</p>
        <div className="container">
          <div className="left_box">
            <div className="category">
              <div className="header">
                <h3>all categories</h3>
              </div>
              <div className="box">
                <ul>
                  <li onClick={() => allCateFilter()}># All</li>
                  <li onClick={() => Filter("perfume")}># perfume</li>
                  <li onClick={() => Filter("body splash")}># body splash</li>
                  <li onClick={() => Filter("candles")}># candles</li>
                  <li onClick={() => Filter("body lotion")}># body mist</li>
                  <li onClick={() => Filter("scrub")}>
                    # home fragrance
                  </li>
                  <li onClick={() => Filter("essential oils")}>
                    #essential oils
                  </li>
                  <li onClick={() => Filter("gift sets")}>#gift sets</li>
                </ul>
              </div>
            </div>
            <div className="banner">
              <div className="img_box">
                <img src="public/image/banner6.jpg" alt="" />
              </div>
            </div>
          </div>
          <div className="right_box">
            <div className="banner">
              <div className="img_box">
                <img src="public/image/shop1.jpg" alt="" />
              </div>
            </div>
            <div className="product_box">
              <h2>Shop Product</h2>
              <div className="product_container">
                {shop.map((curElm) => {
                  return (
                    <>
                      <div className="box" key={curElm.id}>
                        <div className="img_box">
                          <img src={curElm.image} alt="" />
                          <div className="icon">
                            <li>
                              <FaHeart />
                            </li>
                            <li onClick={() => detailPage(curElm)}>
                              <FaEye />
                            </li>
                          </div>
                        </div>
                        <div className="detail">
                          <h3>{curElm.Name}</h3>
                          <p>$ {curElm.price}</p>
                          <button onClick={() => addToCart(curElm)}>
                            Add To Cart
                          </button>
                        </div>
                      </div>
                    </>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Shop;
