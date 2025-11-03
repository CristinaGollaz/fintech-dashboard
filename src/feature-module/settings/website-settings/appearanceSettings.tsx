import { Link } from "react-router";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { screenSize } from "../../../core/common/selectOption";
import SettingsSidebar from "../settingsSidebar";
import ImageWithBasePath from "../../../core/imageWithBasePath";

const AppearanceSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row*/}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                {/* Start setteing sidebar */}
                <SettingsSidebar />
                {/* End setteing sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Appearance</h6>
                  </div>
                  <form>
                    <div className="mb-3">
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-xl-4 col-md-4">
                          <div className="setting-info mb-3">
                            <h6 className="fs-14 mb-1 fw-semibold">
                              Select Theme
                            </h6>
                            <span>Choose theme of website</span>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-8 col-md-8">
                          <div className="row theme-type-images d-flex align-items-center">
                            <div className="col-md-4">
                              <div className="card theme-image">
                                <div className="card-body p-2">
                                  <Link to="#">
                                    <div className="border rounded border-gray mb-2">
                                      <ImageWithBasePath
                                        src="assets/img/theme/light.jpg"
                                        className="img-fluid rounded"
                                        alt="theme"
                                      />
                                    </div>
                                    <p className="text-center fw-medium text-truncate">
                                      Light
                                    </p>
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4">
                              <div className="card theme-image">
                                <div className="card-body p-2">
                                  <Link to="#">
                                    <div className="border rounded border-gray mb-2">
                                      <ImageWithBasePath
                                        src="assets/img/theme/dark.jpg"
                                        className="img-fluid rounded"
                                        alt="theme"
                                      />
                                    </div>
                                    <p className="text-center fw-medium text-truncate">
                                      Dark
                                    </p>
                                  </Link>
                                </div>
                              </div>
                            </div>
                            <div className="col-md-4">
                              <div className="card theme-image">
                                <div className="card-body p-2">
                                  <Link to="#">
                                    <div className="border rounded border-gray mb-2">
                                      <ImageWithBasePath
                                        src="assets/img/theme/automatic.jpg"
                                        className="img-fluid rounded"
                                        alt="theme"
                                      />
                                    </div>
                                    <p className="text-center fw-medium text-truncate">
                                      Automatic
                                    </p>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-xl-4 col-md-4">
                          <div className="setting-info mb-3">
                            <h6 className="fs-14 mb-1 fw-semibold">
                              Accent Color
                            </h6>
                            <span>Choose accent colour of website</span>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-8 col-md-8">
                          <div className="theme-colors d-flex align-items-center justify-content-end mb-3">
                            <ul className="d-flex align-items-center gap-2 flex-wrap list-unstyled">
                              <li>
                                <span className="themecolorset">
                                  <span className="primecolor bg-primary">
                                    <span className="colorcheck text-white">
                                      <i className="ti ti-check text-primary fs-10" />
                                    </span>
                                  </span>
                                </span>
                              </li>
                              <li>
                                <span className="themecolorset">
                                  <span className="primecolor bg-secondary">
                                    <span className="colorcheck text-white">
                                      <i className="ti ti-check text-primary fs-10" />
                                    </span>
                                  </span>
                                </span>
                              </li>
                              <li>
                                <span className="themecolorset">
                                  <span className="primecolor bg-info">
                                    <span className="colorcheck text-white">
                                      <i className="ti ti-check text-primary fs-10" />
                                    </span>
                                  </span>
                                </span>
                              </li>
                              <li>
                                <span className="themecolorset active">
                                  <span className="primecolor bg-danger">
                                    <span className="colorcheck text-white">
                                      <i className="ti ti-check text-primary fs-10" />
                                    </span>
                                  </span>
                                </span>
                              </li>
                            </ul>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center justify-content-between mb-3">
                        <div className="col-xl-4 col-md-4">
                          <div className="">
                            <h6 className="fs-14 mb-1 fw-semibold">
                              Expand Sidebar
                            </h6>
                            <span>Choose expand sidebar</span>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3 col-md-4">
                          <div className="d-flex align-items-center justify-content-end">
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input m-0"
                                type="checkbox"
                                defaultChecked
                              />
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center justify-content-between mb-3">
                        <div className="col-xl-4 col-md-4">
                          <div className="">
                            <h6 className="fs-14 mb-1 fw-semibold">
                              Sidebar Size
                            </h6>
                            <span>Select size of the sidebar to display</span>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3 col-md-4">
                          <div className="d-flex align-items-center justify-content-end mt-2 mt-md-0">
                            <CommonSelect
                              options={screenSize}
                              className="select"
                              defaultValue={screenSize[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center justify-content-between mb-3">
                        <div className="col-xl-4 col-md-4">
                          <div className="">
                            <h6 className="fs-14 mb-1 fw-semibold">
                              Font Family
                            </h6>
                            <span>Select font family of website</span>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3 col-md-4">
                          <div className="d-flex align-items-center justify-content-end mt-2 mt-md-0">
                            <CommonSelect
                              options={screenSize}
                              className="select"
                              defaultValue={screenSize[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                    <div className="text-end settings-bottom-btn mt-0 border-top d-flex align-items-center justify-content-between pt-4 mb-3">
                      <button
                        type="button"
                        className="btn btn-outline-white btn-md me-2"
                      >
                        Cancel
                      </button>
                      <button type="button" className="btn btn-primary btn-md">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row*/}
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

export default AppearanceSettings;
