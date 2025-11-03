import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";

const PluginManager = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container  */}
        <div className="content">
          {/* start row  */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                <SettingsSidebar />
                {/* end col */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <h6 className="fw-bold mb-0">Plugin Manager</h6>
                    <div className="d-flex align-items-center">
                      <Link
                        to="#"
                        className="btn btn-primary d-inline-flex align-items-center"
                        data-bs-toggle="modal"
                        data-bs-target="#google_login"
                      >
                        <i className="isax isax-add-circle5 me-1" />
                        New Plugin
                      </Link>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="card shadow-none">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between border-0 mb-3 pb-0 flex-wrap gap-2">
                            <div className="d-flex align-items-center">
                              <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                                <ImageWithBasePath
                                  src="assets/img/icons/paypal.svg"
                                  alt="Img"
                                />
                              </span>
                              <p className="fw-medium text-gray-9">PayPal</p>
                            </div>
                            <span className="badge badge-soft-primary">
                              Version : 8.78.1
                            </span>
                          </div>
                          <p className="text-truncate line-clamb-2">
                            PayPal is a global digital payments platform that
                            enables secure, fast online transactions.
                          </p>
                        </div>
                        <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                          <div className="d-flex align-items-center">
                            <Link
                              className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                            <Link
                              className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#google_login"
                            >
                              <i className="isax isax-setting-2" />
                            </Link>
                          </div>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input m-0"
                              type="checkbox"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="card shadow-none">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between border-0 mb-3 pb-0 flex-wrap gap-2">
                            <div className="d-flex align-items-center">
                              <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                                <ImageWithBasePath
                                  src="assets/img/icons/google-analytics.svg"
                                  alt="Img"
                                />
                              </span>
                              <p className="fw-medium text-gray-9">
                                Google Analytics
                              </p>
                            </div>
                            <span className="badge badge-soft-primary">
                              Version : GA4
                            </span>
                          </div>
                          <p className="text-truncate line-clamb-2">
                            Google Analytics tracks and analyzes website traffic
                            &amp; user interactions to provide insights.
                          </p>
                        </div>
                        <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                          <div className="d-flex align-items-center">
                            <Link
                              className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                            <Link
                              className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#google_login"
                            >
                              <i className="isax isax-setting-2" />
                            </Link>
                          </div>
                          <div className="form-check form-switch">
                            <input
                              className="form-check-input m-0"
                              type="checkbox"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end col */}
              </div>
              {/* end row */}
            </div>{" "}
            {/* end col */}
          </div>
          {/* end row  */}
        </div>
        {/* container  */}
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
      {/* Start Google Login Settings */}
      <div className="modal fade" id="google_login">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="mb-0">Add Plugin</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body">
              <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column">
                <span className="upload-img d-block mb-2">
                  <i className="isax isax-image text-primary" />
                </span>
                <p className="mb-0 text-gray-9 fw-semibold">
                  Drop Your Files or{" "}
                  <Link
                    to="#"
                    className="text-primary text-decoration-underline"
                  >
                    Browse
                  </Link>
                </p>
                <input type="file" accept="video/image" />
                <p>Maximum size : 50 MB</p>
              </div>
            </div>
            <div className="modal-footer d-flex align-items-center justify-content-between">
              <Link
                to="#"
                className="btn btn-outline-white me-3"
                data-bs-dismiss="modal"
              >
                Cancel
              </Link>
              <Link to="#" className="btn btn-primary">
                Install
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* End Google Login Settings */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/delete.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Delete</h6>
              <p className="mb-3">Are you sure, you want to delete?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.pluginManager} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
            {/* End modal body */}
          </div>
          {/* End modal content */}
        </div>
        {/* End modal dialog */}
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default PluginManager;
