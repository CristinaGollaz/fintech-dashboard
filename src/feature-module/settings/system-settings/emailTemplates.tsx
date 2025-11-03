
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const EmailTemplates = () => {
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
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Email Templates</h6>
                    </div>
                    <div className="mb-3">
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-3">
                          <div className="input-icon-start position-relative mb-3">
                            <span className="input-icon-addon">
                              <i className="isax isax-search-normal" />
                            </span>
                            <input
                              type="text"
                              className="form-control form-control-sm bg-white"
                              placeholder="Search"
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-9">
                          <div className="d-flex justify-content-end align-items-center flex-wrap gap-2 mb-3">
                            <div>
                              <Link
                                to="#"
                                className="btn btn-primary d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                              >
                                <i className="isax isax-add-circle5 me-1" />
                                New Templates
                              </Link>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* Table List */}
                      <div className="table-responsive table-nowrap">
                        <table className="table border mb-0">
                          <thead className="table-light">
                            <tr>
                              <th>Template Name</th>
                              <th>Created On</th>
                              <th>Status</th>
                              <th />
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    Welcome Email
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">24 Jan 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    Booking Confirmation
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">27 Dec 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    Booking Reminder
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">19 Dec 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    Booking Cancellation
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">08 Dec 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    Seasonal Promotions &amp; Discounts
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">25 Nov 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <h6 className="fw-medium fs-14">
                                  <Link
                                    to="#"
                                    data-bs-toggle="modal"
                                    data-bs-target="#view_email"
                                  >
                                    System Update
                                  </Link>
                                </h6>
                              </td>
                              <td>
                                <p className="text-dark">20 Nov 2025</p>
                              </td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td>
                                <div className="action-item">
                                  <Link
                                    to="#"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-more" />
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#view_email"
                                      >
                                        <i className="isax isax-eye me-2" />
                                        View
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#edit_modal"
                                      >
                                        <i className="isax isax-edit me-2" />
                                        Edit
                                      </Link>
                                    </li>
                                    <li>
                                      <Link
                                        to="#"
                                        className="dropdown-item d-flex align-items-center"
                                        data-bs-toggle="modal"
                                        data-bs-target="#delete_modal"
                                      >
                                        <i className="isax isax-trash me-2" />
                                        Delete
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      {/* /Table List */}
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
      {/* Start Add Modal */}
      <div className="modal fade" id="add_modal">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="mb-0">Add Template</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body ">
              <div className="row">
                <div className="col-lg-12">
                  <div className="mb-0">
                    <label className="form-label">
                      Template Name <span className="text-danger">*</span>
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
                Add New
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* End Edit Modal */}
      {/* Start Edit Modal */}
      <div className="modal fade" id="edit_modal">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="mb-0">Edit Template</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body ">
              <div className="row">
                <div className="col-lg-12">
                  <div className="border br-10 p-2 mb-3">
                    <p>
                      Hi{" "}
                      <span className="text-info">
                        {"{"}Customer Name{"}"}
                      </span>
                      ,
                      <br /> Welcome to{" "}
                      <span className="text-info">
                        {"{"}Company Name{"}"}
                      </span>
                      !
                    </p>
                    <p>
                      We’re thrilled to have you as part of our community and
                      are excited to support you in finding the perfect car
                      rental solution. Thank you for choosing us – we truly
                      appreciate your trust and confidence.
                    </p>
                    <p>
                      At{" "}
                      <span className="text-info">
                        {"{"}Company Name{"}"}
                      </span>
                      , our mission is to make your experience as smooth and
                      efficient as possible. Whether you’re looking for the
                      perfect vehicle or need assistance with booking, we’re
                      here to help you every step of the way. If you have any
                      questions or need help, our dedicated support team is
                      always ready to assist you. Feel free to reach out at any
                      time – we’re committed to ensuring you have the best
                      experience possible
                    </p>
                    <p>
                      Thank you again for choosing{" "}
                      <span className="text-info">
                        {"{"}Company Name{"}"}
                      </span>
                      . We’re excited to be part of your journey and look
                      forward to supporting you throughout your rental
                      experience.
                    </p>
                    <p>
                      Best
                      <br /> The{" "}
                      <span className="text-info">
                        {"{"}Company Name{"}"}
                      </span>
                      Team
                    </p>
                  </div>
                  <div className="border rounded-3 p-3 mb-3">
                    <label className="form-label">Tags</label>
                    <ul className="d-flex flex-wrap gap-2">
                      <li>
                        <span className="text-info">
                          {"{"}Company Name{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Booking Number{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Booking Date{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Car Name{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Invoice ID{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Receipt ID{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Pickup Location{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Pickup Date{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Drop-off Location{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Drop-off Date{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Rental Price{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Website URL{"}"}
                        </span>
                      </li>
                      <li>
                        <span className="text-info">
                          {"{"}Discount Code{"}"}
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <label className="form-label mb-0">Status</label>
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
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* End Edit Modal */}
      {/* Start View Email */}
      <div className="modal fade" id="view_email">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="mb-0">Preview Template</h5>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body ">
              <div className="row">
                <div className="col-lg-12">
                  <p>
                    Hi{" "}
                    <span className="text-info">
                      {"{"}Customer Name{"}"}
                    </span>
                    ,
                    <br /> Welcome to{" "}
                    <span className="text-info">
                      {"{"}Company Name{"}"}
                    </span>
                    !
                  </p>
                  <p>
                    We’re thrilled to have you as part of our community and are
                    excited to support you in finding the perfect car rental
                    solution. Thank you for choosing us – we truly appreciate
                    your trust and confidence.
                  </p>
                  <p>
                    At{" "}
                    <span className="text-info">
                      {"{"}Company Name{"}"}
                    </span>
                    , our mission is to make your experience as smooth and
                    efficient as possible. Whether you’re looking for the
                    perfect vehicle or need assistance with booking, we’re here
                    to help you every step of the way. If you have any questions
                    or need help, our dedicated support team is always ready to
                    assist you. Feel free to reach out at any time – we’re
                    committed to ensuring you have the best experience possible
                  </p>
                  <p>
                    Thank you again for choosing{" "}
                    <span className="text-info">
                      {"{"}Company Name{"}"}
                    </span>
                    . We’re excited to be part of your journey and look forward
                    to supporting you throughout your rental experience.
                  </p>
                  <p>
                    Best
                    <br /> The{" "}
                    <span className="text-info">
                      {"{"}Company Name{"}"}
                    </span>
                    Team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End View Email */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Email Template</h6>
              <p className="mb-3">
                Are you sure, you want to delete email template?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.emailTemplates} className="btn btn-primary">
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

export default EmailTemplates;
