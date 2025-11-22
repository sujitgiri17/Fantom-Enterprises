import { subCategoryMockData } from "./__Mock__data";
import "./subCategory.style.scss";

const SubCategoryComponent = ({ categoryName }) => {
  const subCategories = subCategoryMockData[categoryName?.replace(/ +/g, "_").toLowerCase()];

  if (!subCategories || subCategories.length === 0) {
    return null;
  }

  return (
    <div className="Sub_category_container">
      <div className="Heading_wrapper">
        <h2 className="Heading">Sub Categories</h2>
        <div className="Heading_underline"></div>
        <p className="Heading_subtitle">Explore our specialized product categories</p>
      </div>
      
      <div className="Categories_grid">
        {subCategories.map((item, index) => (
          <div 
            key={`${item.title}-${index}`} 
            className="Category_card"
            style={{ '--animation-delay': `${index * 0.1}s` }}
          >
            <div className="Image_container">
              <img 
                loading="lazy" 
                src={item.imgSrc} 
                alt={`${item.title} category`}
                className="Category_image"
              />
              <div className="Image_overlay">
                <div className="Overlay_content">
                  <span className="View_text">View Products</span>
                  <div className="Arrow_icon">→</div>
                </div>
              </div>
            </div>
            
            <div className="Card_content">
              <h3 className="Category_title">{item.title}</h3>
              <div className="Title_accent"></div>
            </div>
            
            <div className="Card_hover_effect"></div>
          </div>
        ))}
      </div>
      
      {subCategories.length > 6 && (
        <div className="View_all_wrapper">
          <button className="View_all_btn">
            View All Categories
            <span className="Btn_arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SubCategoryComponent;