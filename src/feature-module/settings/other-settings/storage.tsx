
import SettingsSidebar from "../settingsSidebar";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { Link } from "react-router";

const Storage = () => {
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
              {/* start row */}
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div>
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Storage</h6>
                    </div>
                    {/* start row */}
                    <div className="row">
                      <div className="col-md-6">
                        <div className="card shadow-none">
                          <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between">
                              <div className="d-flex align-items-center">
                                <span className="avatar avatar-md bg-light rounded p-2 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/icons/storage-icon-01.svg"
                                    className="img-fluid"
                                    alt="Img"
                                  />
                                </span>
                                <p className="fw-medium text-dark">
                                  Local Storage
                                </p>
                              </div>
                              <div className="d-flex align-items-center">
                                <div className="form-check form-switch">
                                  <input
                                    type="checkbox"
                                    id="user1"
                                    className="form-check-input"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                        {/* end card */}
                      </div>
                      <div className="col-md-6">
                        <div className="card shadow-none">
                          <div className="card-body">
                            <div className="d-flex align-items-center justify-content-between">
                              <div className="d-flex align-items-center">
                                <span className="avatar avatar-md bg-light rounded p-2 me-2">
                                  <ImageWithBasePath
                                    src="assets/img/icons/storage-icon-02.svg"
                                    className="img-fluid"
                                    alt="Img"
                                  />
                                </span>
                                <p className="fw-medium text-dark">AWS</p>
                              </div>
                              <div className="d-flex align-items-center">
                                <Link
                                  to="#"
                                  className="btn btn-sm btn-light rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                  data-bs-toggle="modal"
                                  data-bs-target="#aws_modal"
                                >
                                  <i className="isax isax-setting-2 fs-14" />
                                </Link>
                                <div className="form-check form-switch">
                                  <input
                                    type="checkbox"
                                    id="user2"
                                    className="form-check-input"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                        {/* end card */}
                      </div>
                    </div>
                    {/* end row */}
                  </div>
                </div>
              </div>
              {/* end row */}
            </div>
          </div>
        </div>
        {/*Start Footer*/}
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
      {/* Start Modal  */}
      <div id="aws_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">AWS</h4>
              <button
                type="button"
                className="btn-close custom-btn-close btn-close-modal"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    AWS Access Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Secret Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Bucket Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Region <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div>
                  <label className="form-label">
                    Base URL <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
              </div>
              <div className="modal-footer d-flex align-items-center justify-content-between gap-1">
                <button
                  type="button"
                  className="btn btn-outline-white"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Modal */}
    </>
  );
};

export default Storage;
