
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const PaymentMethods = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start conatiner */}
        <div className="content">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-0">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Payments Method</h6>
                    </div>
                    <form>
                      <div className="card-body">
                        {/* start row */}
                        <div className="row align-items-center saas-settings">
                          <div className="col-md-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/paypal-name.svg"
                                      alt="image"
                                    />
                                  </span>
                                  <span className="badge badge-soft-success d-inline-flex align-items-center ms-2">
                                    <span className="badge-dot bg-success me-1" />
                                    Connected
                                  </span>
                                </div>
                                <p className="text-truncate line-clamb-2">
                                  PayPal is the faster, safer way to send and
                                  receive money{" "}
                                </p>
                              </div>{" "}
                              {/* end card body */}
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
                                    data-bs-target="#add_paypall"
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
                              </div>{" "}
                              {/* end card footer */}
                            </div>{" "}
                            {/* end card */}
                          </div>{" "}
                          {/* end col */}
                          <div className="col-md-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/stripe-icon.svg"
                                      alt="image"
                                    />
                                  </span>
                                  <span className="badge badge-soft-success d-inline-flex align-items-center ms-2">
                                    <span className="badge-dot bg-success me-1" />
                                    Connected
                                  </span>
                                </div>
                                <p className="text-truncate line-clamb-2">
                                  APIs to accept cards, manage subscriptions,
                                  send money.{" "}
                                </p>
                              </div>{" "}
                              {/* end card body */}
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
                                    data-bs-target="#add_strip"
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
                              </div>{" "}
                              {/* end card footer */}
                            </div>{" "}
                            {/* end card */}
                          </div>{" "}
                          {/* end col */}
                          <div className="col-md-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/razorpay-icon.svg"
                                      alt="image"
                                    />
                                  </span>
                                  <span className="badge badge-soft-success d-inline-flex align-items-center ms-2">
                                    <span className="badge-dot bg-success me-1" />
                                    Connected
                                  </span>
                                </div>
                                <p className="text-truncate line-clamb-2">
                                  Razorpay is an India's all in one payment
                                  solution.{" "}
                                </p>
                              </div>{" "}
                              {/* end card body */}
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
                                    data-bs-target="#add_razorpay"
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
                              </div>{" "}
                              {/* end card footer */}
                            </div>{" "}
                            {/* end card */}
                          </div>{" "}
                          {/* end col */}
                          <div className="col-md-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center justify-content-between mb-2">
                                  <span>
                                    <ImageWithBasePath
                                      src="assets/img/icons/applepay-icon.svg"
                                      alt="image"
                                    />
                                  </span>
                                  <span className="badge badge-soft-primary d-inline-flex align-items-center ms-2">
                                    <span className="badge-dot bg-dark me-1" />
                                    Not Connected
                                  </span>
                                </div>
                                <p className="text-truncate line-clamb-2">
                                  PayPal is the faster, safer way to send and
                                  <br /> receive money{" "}
                                </p>
                              </div>{" "}
                              {/* end col */}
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
                                    data-bs-target="#add_applepay"
                                  >
                                    <i className="isax isax-setting-2" />
                                  </Link>
                                </div>
                              </div>{" "}
                              {/* end card footer */}
                            </div>{" "}
                            {/* end card */}
                          </div>{" "}
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>{" "}
                      {/* end card body */}
                    </form>
                  </div>
                </div>{" "}
                {/* end col */}
              </div>
              {/* end row */}
            </div>{" "}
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
      {/* Start Add Modal  */}
      <div id="add_paypall" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">PayPal</h4>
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
                <div className="mb-3">
                  <label className="form-label">
                    From Email Address <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Secret Key <span className="text-danger">*</span>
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
      {/* End Add Modal */}
      {/* Start Add Modal  */}
      <div id="add_strip" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Strip</h4>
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
                <div className="mb-3">
                  <label className="form-label">
                    From Email Address <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Secret Key <span className="text-danger">*</span>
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
      {/* End Add Modal */}
      {/* Start Add Modal  */}
      <div id="add_razorpay" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Razorpay</h4>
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
                <div className="mb-3">
                  <label className="form-label">
                    From Email Address <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Secret Key <span className="text-danger">*</span>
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
      {/* End Add Modal */}
      {/* Start Add Modal  */}
      <div id="add_applepay" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Apple Pay</h4>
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
                <div className="mb-3">
                  <label className="form-label">
                    From Email Address <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    API Key <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Secret Key <span className="text-danger">*</span>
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
      {/* End Add Modal */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Payment Method</h6>
              <p className="mb-3">
                Are you sure, you want to delete payment method?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.paymentMethods} className="btn btn-primary">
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

export default PaymentMethods;
