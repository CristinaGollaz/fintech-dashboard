import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <>
      {/* Start Footer*/}
      <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4">
        <p className="text-dark mb-0">
          © 2025{" "}
          <Link to="#" className="link-primary">
            Kanakku
          </Link>
          , All Rights Reserved
        </p>
        <p className="text-dark">Version : 1.3.8</p>
      </div>
      {/* End Footer*/}
    </>
  );
};

export default Footer;
