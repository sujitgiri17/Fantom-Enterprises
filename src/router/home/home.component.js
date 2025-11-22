import { useEffect } from "react";
import BannerComponent from "../../components/banner/banner.component";
import "../../router/home/home.styles.scss";

const HomeComponent = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Hero Banner */}
      <BannerComponent />
    </>
  );
};

export default HomeComponent;
