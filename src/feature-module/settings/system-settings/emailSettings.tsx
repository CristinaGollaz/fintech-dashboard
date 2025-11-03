
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const EmailSettings = () => {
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
                    <div className="pb-3 d-flex align-items-center justify-content-between border-bottom mb-3">
                      <h6 className="mb-0">Email Settings</h6>
                      <Link
                        to="#"
                        className="btn btn-primary"
                        data-bs-toggle="modal"
                        data-bs-target="#sendgrid"
                      >
                        <i className="isax isax-send-25 me-1" />
                        Send Test Email
                      </Link>
                    </div>
                    <div className="mb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-6 d-flex">
                          <div className="card flex-fill">
                            <div className="card-body">
                              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                                <div className="d-flex align-items-center">
                                  <span className="avatar avatar-lg bg-light me-2 p-2 flex-shrink-0">
                                    <ImageWithBasePath
                                      src="assets/img/settings/phpmail.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                  <p className="text-gray-9 fw-medium">
                                    PHP Mailer
                                  </p>
                                </div>
                                <span className="badge badge-soft-success d-flex align-items-center">
                                  <span className="badge-dot bg-success me-1" />{" "}
                                  Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                Used to send emails safely and easily via PHP
                                code from a web server.
                              </p>
                            </div>
                            <div className="card-footer bg-light">
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex justify-content-between align-items-center">
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash fs-14" />
                                  </Link>
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#phpmailersettings"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input ms-0"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6 d-flex">
                          <div className="card flex-fill">
                            <div className="card-body">
                              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                                <div className="d-flex align-items-center">
                                  <span className="avatar avatar-lg bg-light me-2 p-2 flex-shrink-0">
                                    <ImageWithBasePath
                                      src="assets/img/settings/smtp.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                  <p className="text-gray-9 fw-medium">SMTP</p>
                                </div>
                                <span className="badge badge-soft-success d-flex align-items-center">
                                  <span className="badge-dot bg-success me-1" />{" "}
                                  Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                SMTP is used to send, relay or forward messages
                                from a mail client.
                              </p>
                            </div>
                            {/* end card body */}
                            <div className="card-footer bg-light">
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex justify-content-between align-items-center">
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash fs-14" />
                                  </Link>
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#smtpsettings"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input ms-0"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </div>
                            </div>
                            {/* end card footer */}
                          </div>
                          {/* end card */}
                        </div>
                        {/* end col */}
                        <div className="col-md-6 d-flex">
                          <div className="card flex-fill">
                            <div className="card-body">
                              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                                <div className="d-flex align-items-center">
                                  <span className="avatar avatar-lg bg-light me-2 p-2 flex-shrink-0">
                                    <ImageWithBasePath
                                      src="assets/img/settings/sendgrid.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                  <p className="text-gray-9 fw-medium">
                                    Send Grid
                                  </p>
                                </div>
                                <span className="badge badge-soft-primary d-flex align-items-center">
                                  <span className="badge-dot bg-dark me-1" />{" "}
                                  Not Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                Cloud-based email marketing tool that assists
                                marketers and developers.
                              </p>
                            </div>
                            {/* end card body */}
                            <div className="card-footer bg-light">
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="d-flex justify-content-between align-items-center">
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash fs-14" />
                                  </Link>
                                  <Link
                                    to="#"
                                    className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                                    data-bs-toggle="modal"
                                    data-bs-target="#phpmailersettings"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input ms-0"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </div>
                            </div>
                            {/* end card footer */}
                          </div>
                          {/* end card */}
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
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
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
      {/* Start Add Modal  */}
      <div id="phpmailersettings" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">PHP Mailer</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        From Email Address{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Email Password <span className="text-danger">*</span>
                      </label>
                      <input type="password" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        From Email Name <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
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
      {/* End Add Modal */}
      {/* Start Add Modal  */}
      <div id="smtpsettings" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">SMTP</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        From Email Address{" "}
                        <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Email Password <span className="text-danger">*</span>
                      </label>
                      <input type="password" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Email Host <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Port <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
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
      {/* End Add Modal */}
      {/* Start Add Modal  */}
      <div id="sendgrid" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Test Mail</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Email Address <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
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
      {/* End Add Modal */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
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
                <Link to={all_routes.emailSettings} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default EmailSettings;
