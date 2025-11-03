
import SettingsSidebar from "../settingsSidebar";
import { Link } from "react-router";

const ClearCache = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-12 mx-auto">
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div>
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Clear Cache</h6>
                    </div>
                    <div className="mb-3">
                      <p className="fw-medium text-gray-5">
                        Clearing the cache may improve performance but will
                        remove temporary files, stored preferences, and cached
                        data from websites and applications.
                      </p>
                    </div>
                    <Link to="#" className="btn btn-primary">
                      Clear Cache
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* end row */}
        </div>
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

export default ClearCache;
