
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const SmsGateways = () => {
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
                      <h6 className="mb-0">SMS Gateways</h6>
                    </div>
                    <div className="mb-0">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-6 d-flex">
                          <div className="card flex-fill">
                            <div className="card-body">
                              <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                                <div className="d-flex align-items-center">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/nexmo-logo-icon.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                </div>
                                <span className="badge badge-soft-success d-flex align-items-center">
                                  <span className="badge-dot bg-success me-1" />
                                  Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                Enables seamless communication through SMS,
                                voice, and APIs.
                              </p>
                            </div>
                            {/* end card body */}
                            <div className="card-footer">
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
                                    data-bs-target="#add_nexmo"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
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
                              <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                                <div className="d-flex align-items-center">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/two-factor-icon.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                </div>
                                <span className="badge badge-soft-success d-flex align-items-center">
                                  <span className="badge-dot bg-success me-1" />
                                  Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                2Factor offers simple sms integration
                                API&nbsp;and sample code to send SMS
                              </p>
                            </div>
                            {/* end card body */}
                            <div className="card-footer">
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
                                    data-bs-target="#add_2factor"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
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
                              <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                                <div className="d-flex align-items-center">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/twilio-icon.svg"
                                      className="img-fluid"
                                      alt="img"
                                    />
                                  </span>
                                </div>
                                <span className="badge badge-soft-primary d-flex align-items-center text-gray-9">
                                  <span className="badge-dot bg-dark me-1" />
                                  Not Connected
                                </span>
                              </div>
                              <p className="fs-13">
                                Twilio provides APIs for messaging, voice, and
                                video integration.
                              </p>
                            </div>
                            <div className="card-footer">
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
                                    data-bs-target="#add_twilio"
                                  >
                                    <i className="isax isax-setting-2 fs-14" />
                                  </Link>
                                </div>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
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
        {/* Start Footer */}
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
      {/* Start Add nexom */}
      <div className="modal fade" id="add_nexmo">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h5 className="mb-0">Nexmo</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            {/* End modal header */}
            <form>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Secret Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Sender ID <span className="text-danger">*</span>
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
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* End Add nexom */}
      {/* Start Add 2factor */}
      <div className="modal fade" id="add_2factor">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h5 className="mb-0">2Factor</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            {/* End modal header */}
            <form>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Secret Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Sender ID <span className="text-danger">*</span>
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
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* End Add nexom */}
      {/* Start Add twilio */}
      <div className="modal fade" id="add_twilio">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h5 className="mb-0">Twilio</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            {/* End modal header */}
            <form>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Secret Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Sender ID <span className="text-danger">*</span>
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
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* End Add nexom */}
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
                <Link to={all_routes.smsGateways} className="btn btn-primary">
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

export default SmsGateways;
