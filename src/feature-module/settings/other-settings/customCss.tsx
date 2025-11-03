
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";

const CustomCss = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-12 mx-auto">
              {/* start row */}
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div>
                    <div className="pb-3 d-flex border-bottom mb-3">
                      <h6 className="mb-0">Custom CSS</h6>
                    </div>
                    <div className="mb-3">
                      <h5 className="mb-3 text-dark fs-14">Write Custom CSS</h5>
                      <div className="bg-light text-gray-9 rounded-3 border">
                        <pre className="language-markup mb-0">
                          <code className="language-markup mb-0">
                            {"\n"}
                            {"    "}.section-header {"{"} {"\n"}
                            {"        "}margin-bottom: 50px;{"\n"}
                            {"    "}
                            {"}"}
                            {"\n"}
                            {"    "}.section-header h2{"{"}
                            {"\n"}
                            {"        "}font-size: 36px;{"\n"}
                            {"        "}font-weight: 700;{"\n"}
                            {"        "}color: #0A0A0A;{"\n"}
                            {"        "}margin-bottom: 14px;{"\n"}
                            {"    "}
                            {"}"}
                            {"\n"}
                            {"    "}.section-header h5 {"{"}
                            {"\n"}
                            {"        "}font-size: 18px;{"\n"}
                            {"        "}color: #680A83;{"\n"}
                            {"        "}font-weight: 600;{"\n"}
                            {"        "}text-align: center;{"\n"}
                            {"        "}margin-bottom: 8px;{"\n"}
                            {"    "}
                            {"}"}
                            {"\n"}
                          </code>
                          {"\n"}
                        </pre>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between border-top pt-4">
                      <Link
                        to="#"
                        className="btn btn-outline-white"
                      >
                        Cancel
                      </Link>
                      <Link to="#" className="btn btn-primary">
                        Save Changes
                      </Link>
                    </div>
                  </div>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4 border-top">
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
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default CustomCss;
