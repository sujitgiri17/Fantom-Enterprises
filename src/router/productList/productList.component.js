import { Link } from "react-router-dom";
import { memo, useEffect, useMemo } from "react";
import { categoriesList, productListData } from "./__mock__data";
import { withRouter } from "../../utils/withRouter";

import "./productList.style.scss";

const ProductListComponent = ({ router }) => {
  const {
    params: { category_name, product_list_name },
  } = router;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [category_name, product_list_name]);

  const formattedCategoryName = useMemo(
    () => category_name.replace(/-/g, " "),
    [category_name]
  );

  const formattedProductListName = useMemo(
    () => product_list_name.replace(/-/g, " "),
    [product_list_name]
  );

  const Breadcrumbs = memo(() => (
    <div className="Breadcrumbs_container">
      <nav className="Breadcrumbs_wrapper" aria-label="Breadcrumb">
        <Link className="Root_page" to="/">
          Home
        </Link>
        <span>/</span>
        <Link className="Root_page" to={`/${category_name}`}>
          {formattedCategoryName}
        </Link>
        <span>/</span>
        <Link to={`/${category_name}/${product_list_name}`}>
          {formattedProductListName}
        </Link>
      </nav>
    </div>
  ));

  return (
    <div className="ProductList_container">
      <Breadcrumbs />
      <div className="ProductList_container_wrapper">
        <aside className="Left_side">
          <p className="Heading">Categories:</p>
          <div className="List_wrapper">
            <ul>
              {categoriesList.map((category) => (
                <li key={category.id}>{category.title}</li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="Right_side">
          <div className="Details_wrapper">
            <div className="Heading_wrapper">
              <h1 className="Heading">{formattedCategoryName}</h1>
              {/* <span className="Count">(240 Products)</span> */}
            </div>
            <p className="Info_text">
              Discover essential safety supplies for every industry. From
              protective gear to safety signage,{" "}
              <b>we have everything you need to keep your workplace safe.</b>
            </p>
          </div>

          <div className="Product_list_Container">
            <div className="Product_list_wrapper">
              {productListData.map((product) => (
                <div className="Slider_img_wrapper" key={product.id || product.title}>
                  <div className="Img_wrapper">
                    <img
                      src={product.imgSrc}
                      alt={product.title}
                      loading="lazy"
                    />
                  </div>
                  <div className="Details_wrapper">
                    <div className="Brand_name">{product.title}</div>
                    <div className="Product_title">{product.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default withRouter(ProductListComponent);