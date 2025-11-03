
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { cookiesPosition } from "../../../core/common/selectOption";

const GdprCookies = () => {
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
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 d-flex align-items-center justify-content-between border-bottom mb-3">
                      <h6 className="mb-0">GDPR Cookies</h6>
                    </div>
                    <form>
                      <div className="mb-3">
                        <div className="row mb-3 align-items-center justify-content-between">
                          <div className="col-xl-4 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Cookies Position{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-xl-6">
                            <div>
                              <CommonSelect
                                    options={cookiesPosition}
                                    className="select"
                                    defaultValue={cookiesPosition[0]}
                                />
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                        <div className="row mb-3 align-items-center justify-content-between">
                          <div className="col-xl-4 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Agree Button Text{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-xl-6">
                            <div>
                              <input type="text" className="form-control" />
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                        <div className="row mb-3 align-items-center justify-content-between">
                          <div className="col-xl-4 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Decline Button Text{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-xl-6">
                            <div>
                              <input type="text" className="form-control" />
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                        <div className="row mb-3 align-items-center">
                          <div className="col-9 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Show Decline Button{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-3">
                            <div className="form-check form-check-sm form-switch text-end">
                              <label className="form-check-label form-label m-0">
                                <input
                                  className="form-check-input form-label"
                                  type="checkbox"
                                  role="switch"
                                  defaultChecked
                                />
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                        <div className="row mb-3 ">
                          <div className="col-xl-4 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Cookies Content Text{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-xl-8">
                            <div>
                              <div className="summernote" />
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                        <div className="row align-items-center">
                          <div className="col-xl-4 d-flex">
                            <div className="d-flex align-items-center justify-content-center">
                              <label className="form-label">
                                Links for Cookies Page{" "}
                                <span className="text-danger">*</span>
                              </label>
                            </div>
                          </div>{" "}
                          {/* end col */}
                          <div className="col-xl-8">
                            <div>
                              <input type="text" className="form-control" />
                            </div>
                          </div>{" "}
                          {/* end col */}
                        </div>{" "}
                        {/* end row */}
                      </div>
                      <div className="d-flex align-items-center justify-content-between border-top pt-4">
                        <Link
                          to="#"
                          className="btn btn-outline-white"
                        >
                          Cancel
                        </Link>
                        <Link
                          to="#"
                          className="btn btn-primary"
                        >
                          Save Changes
                        </Link>
                      </div>
                    </form>
                  </div>
                </div>{" "}
                {/* end col */}
              </div>{" "}
              {/* end row */}
            </div>
          </div>{" "}
          {/* end col */}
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

export default GdprCookies;
