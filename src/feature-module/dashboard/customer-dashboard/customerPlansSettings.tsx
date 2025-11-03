import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";

const CustomerPlansSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Conatiner  */}
        <div className="content">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                <div className="col-xxl-3 col-lg-4">
                  <div className="card settings-card">
                    <div className="card-header">
                      <h6 className="mb-0">Settings</h6>
                    </div>
                    <div className="card-body">
                      <div className="sidebars settings-sidebar">
                        <div className="sidebar-inner">
                          <div className="sidebar-menu p-0">
                            <ul>
                              <li>
                                <Link
                                  to={all_routes.customerAccountSettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-user-octagon fs-18 me-1" />
                                  Account Settings
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerSecuritySettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-security-safe fs-18 me-1" />
                                  Security
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerPlansSettings}
                                  className="active fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-transaction-minus fs-18 me-1" />
                                  Plans &amp; Billings
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerNotificationSettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-notification fs-18 me-1" />
                                  Notifications
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                </div>
                {/* end col */}
                <div className="col-xxl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Plans &amp; Billings</h6>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <span className="bg-dark avatar avatar-sm me-2 flex-shrink-0">
                        <i className="isax isax-info-circle fs-14" />
                      </span>
                      <h6 className="fs-16 fw-semibold mb-0">
                        Current Plan Information
                      </h6>
                    </div>
                    <form>
                      <div className="mb-3 border-bottom">
                        <div className="card shadow-none bg-light">
                          <div className="card-body">
                            <div className="mb-0">
                              <div className="d-flex align-items-center justify-content-between">
                                <div className="">
                                  <h6 className="fw-bold mb-2 fs-14">
                                    Basic Plan
                                  </h6>
                                  <div className="progress-container">
                                    <svg
                                      className="progress-circle me-2"
                                      viewBox="0 0 36 36"
                                    >
                                      <circle
                                        className="progress-bar"
                                        cx={18}
                                        cy={18}
                                        r={16}
                                      />
                                      <circle
                                        className="progress-bar-fill"
                                        cx={18}
                                        cy={18}
                                        r={16}
                                      />
                                    </svg>
                                    <span className="fs-14">20 Days Left</span>
                                  </div>
                                </div>
                                <div>
                                  <button
                                    type="button"
                                    className="btn btn-primary btn-md d-inline-flex align-items-center"
                                    data-bs-toggle="modal"
                                    data-bs-target="#upgrade"
                                  >
                                    {" "}
                                    <i className="isax isax-crown me-1" />
                                    Upgrade
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end card body */}
                        </div>
                        {/* end card */}
                      </div>
                      <div className="mb-0">
                        <div className="d-flex align-items-center mb-3">
                          <span className="bg-dark avatar avatar-sm me-2 flex-shrink-0">
                            <i className="isax isax-card fs-14" />
                          </span>
                          <h6 className="fs-16 fw-semibold mb-0">
                            Saved Cards
                          </h6>
                        </div>
                        {/* start row */}
                        <div className="row">
                          <div className="col-xl-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                  <Link to="#">
                                    <ImageWithBasePath
                                      src="assets/img/settings/payment-icon-01.svg"
                                      className="img-fluid me-2"
                                      alt="clock"
                                    />
                                  </Link>
                                  <div>
                                    <p className="mb-1">James Peterson</p>
                                    <h6 className="fs-14 fw-medium mb-1">
                                      Visa •••• 1568
                                    </h6>
                                  </div>
                                </div>
                                <div className="d-flex align-items-center justify-content-between">
                                  <Link
                                    to="#"
                                    className="badge badge-success bg-success"
                                  >
                                    Default
                                  </Link>
                                  <div className="d-flex align-items-center">
                                    <Link
                                      to="#"
                                      className="avatar text-dark avatar-md border rounded-circle me-2 bg-light"
                                    >
                                      <i className="isax isax-edit text-gray" />
                                    </Link>
                                    <Link
                                      to="#"
                                      className="avatar text-dark avatar-md border rounded-circle bg-light"
                                      data-bs-toggle="modal"
                                      data-bs-target="#delete_card"
                                    >
                                      <i className="isax isax-trash text-gray" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/* end col */}
                          <div className="col-xl-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <div className="d-flex align-items-center mb-3">
                                  <Link to="#">
                                    <ImageWithBasePath
                                      src="assets/img/settings/payment-icon-02.svg"
                                      className="img-fluid me-2"
                                      alt="clock"
                                    />
                                  </Link>
                                  <div>
                                    <p className="mb-1">Raymond Rowley</p>
                                    <h6 className="fs-14 fw-medium mb-1">
                                      Mastercard •••• 1279
                                    </h6>
                                  </div>
                                </div>
                                <div className="d-flex align-items-center justify-content-between">
                                  <Link
                                    to="#"
                                    className="text-primary text-decoration-underline"
                                  >
                                    Set as Default
                                  </Link>
                                  <div className="d-flex align-items-center">
                                    <Link
                                      to="#"
                                      className="avatar text-dark avatar-md border rounded-circle me-2 bg-light"
                                    >
                                      <i className="isax isax-edit text-gray" />
                                    </Link>
                                    <Link
                                      to="#"
                                      className="avatar text-dark avatar-md border rounded-circle bg-light"
                                      data-bs-toggle="modal"
                                      data-bs-target="#delete_card"
                                    >
                                      <i className="isax isax-trash text-gray" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                              {/* end card body */}
                            </div>
                            {/* end card */}
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="mb-3 border-top pt-4">
                        <div className="d-flex align-items-center mb-3">
                          <span className="bg-dark avatar avatar-sm me-2 flex-shrink-0">
                            <i className="isax isax-transaction-minus fs-14" />
                          </span>
                          <h6 className="fs-16 fw-semibold mb-0">
                            Transactions
                          </h6>
                        </div>
                        <div>
                          {/* Table Search */}
                          <div className="mb-3">
                            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                              <div className="d-flex align-items-center flex-wrap gap-2">
                                <div className="input-icon-start position-relative me-2">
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
                              <div className="d-flex align-items-center flex-wrap gap-2">
                                <div className="dropdown me-1">
                                  <Link
                                    to="#"
                                    className="btn btn-outline-white d-inline-flex align-items-center"
                                    data-bs-toggle="dropdown"
                                  >
                                    <i className="isax isax-export-1 me-1" />
                                    Export
                                  </Link>
                                  <ul className="dropdown-menu">
                                    <li>
                                      <Link className="dropdown-item" to="#">
                                        Download as PDF
                                      </Link>
                                    </li>
                                    <li>
                                      <Link className="dropdown-item" to="#">
                                        Download as Excel
                                      </Link>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* /Table Search */}
                          {/* Table List */}
                          <div className="table-responsive table-nowrap">
                            <table className="table border mb-0">
                              <thead className="table-light">
                                <tr>
                                  <th>Plan Name</th>
                                  <th>Amount</th>
                                  <th>Purchased Date</th>
                                  <th>End Date</th>
                                  <th>Status</th>
                                  <th className="no-sort" />
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>
                                    <p className="text-dark">Basic</p>
                                  </td>
                                  <td>$99</td>
                                  <td>22 Feb 2025</td>
                                  <td>22 Mar 2025</td>
                                  <td>
                                    <span className="badge badge-soft-success d-inline-flex align-items-center">
                                      Completed
                                      <i className="isax isax-tick-circle5 ms-1" />
                                    </span>
                                  </td>
                                  <td className="action-item">
                                    <Link to="#" data-bs-toggle="dropdown">
                                      <i className="isax isax-more" />
                                    </Link>
                                    <ul className="dropdown-menu">
                                      <li>
                                        <Link
                                          to="#"
                                          className="dropdown-item d-flex align-items-center"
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
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="text-dark">Premium</p>
                                  </td>
                                  <td>$199</td>
                                  <td>22 Jan 2025</td>
                                  <td>22 Feb 2025</td>
                                  <td>
                                    <span className="badge badge-soft-success d-inline-flex align-items-center">
                                      Completed
                                      <i className="isax isax-tick-circle5 ms-1" />
                                    </span>
                                  </td>
                                  <td className="action-item">
                                    <Link to="#" data-bs-toggle="dropdown">
                                      <i className="isax isax-more" />
                                    </Link>
                                    <ul className="dropdown-menu">
                                      <li>
                                        <Link
                                          to="#"
                                          className="dropdown-item d-flex align-items-center"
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
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="text-dark">Enterprise</p>
                                  </td>
                                  <td>$299</td>
                                  <td>22 Dec 2025</td>
                                  <td>22 Jan 2025</td>
                                  <td>
                                    <span className="badge badge-soft-success d-inline-flex align-items-center">
                                      Completed
                                      <i className="isax isax-tick-circle5 ms-1" />
                                    </span>
                                  </td>
                                  <td className="action-item">
                                    <Link to="#" data-bs-toggle="dropdown">
                                      <i className="isax isax-more" />
                                    </Link>
                                    <ul className="dropdown-menu">
                                      <li>
                                        <Link
                                          to="#"
                                          className="dropdown-item d-flex align-items-center"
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
                                  </td>
                                </tr>
                                <tr>
                                  <td>
                                    <p className="text-dark">Premium</p>
                                  </td>
                                  <td>$199</td>
                                  <td>22 Nov 2025</td>
                                  <td>22 Dec 2025</td>
                                  <td>
                                    <span className="badge badge-soft-success d-inline-flex align-items-center">
                                      Completed
                                      <i className="isax isax-tick-circle5 ms-1" />
                                    </span>
                                  </td>
                                  <td className="action-item">
                                    <Link to="#" data-bs-toggle="dropdown">
                                      <i className="isax isax-more" />
                                    </Link>
                                    <ul className="dropdown-menu">
                                      <li>
                                        <Link
                                          to="#"
                                          className="dropdown-item d-flex align-items-center"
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
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          {/* /Table List */}
                        </div>
                      </div>
                    </form>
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
      {/* Start Upgrade */}
      <div className="modal fade" id="upgrade">
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Upgrade Plan</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body pb-0">
              {/* Start Pricing */}
              <div>
                <div className="text-center">
                  <div className="d-inline-flex py-2 px-3 rounded-pill bg-light justify-content-center align-items-center mb-3">
                    <p className="mb-0 me-2">Monthly</p>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        defaultChecked
                      />
                    </div>
                    <p>Yearly</p>
                  </div>
                </div>
                {/* start row */}
                <div className="row justify-content-center">
                  <div className="col-xl-3 col-lg-6 col-sm-12">
                    <div className="card border rounded mb-3">
                      <div className="card-body">
                        <div className="pricing-content mb-3">
                          <div className="mb-3">
                            <h6 className="fs-14 mb-0">Basic</h6>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <h3 className="d-flex align-items-center">
                              $99
                              <span className="fs-14 fw-normal text-gray-9 me-2">
                                /month
                              </span>
                            </h3>
                            <span className="badge badge-sm bg-info text-white border px-1 rounded text-truncate">
                              Only 10 Users
                            </span>
                          </div>
                          <p className="mb-3 text-truncate line-clamb-2">
                            Best for Freelancers &amp; small businesses needs
                            simple invoicing.
                          </p>
                          <Link
                            to="#"
                            className="d-flex align-items-center justify-content-center btn border taxt-gray-100 rounded w-100 mb-3"
                            data-bs-toggle="modal"
                            data-bs-target="#checkout"
                          >
                            <i className="isax isax-shopping-cart me-1" /> Buy
                            Plan
                          </Link>
                          <div className="price-hdr">
                            <h6 className="fs-10 fw-semibold text-gray-9 me-2 ms-2 mb-0">
                              FEATURES
                            </h6>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              1 Business Account + 1 User
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              14+ Invoice templates
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Collect Online Payments
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              40+ Reports &amp; Insights
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Variants
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Add custom fields &amp; charges
                            </span>
                            <span className="text-dark d-flex align-items-center">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Convert documents
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                    {/* end card */}
                  </div>
                  {/* end col */}
                  <div className="col-xl-3 col-lg-6 col-sm-12">
                    <div className="card border rounded mb-3">
                      <div className="card-body">
                        <div className="pricing-content mb-3">
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 mb-0">Standard</h6>
                            <span className="badge bg-primary text-white">
                              Most Popular
                            </span>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <h3 className="d-inline-flex align-items-center">
                              $199
                              <span className="fs-14 fw-normal text-gray-9 me-2">
                                /month
                              </span>
                            </h3>
                            <span className="badge badge-sm bg-info px-1 text-white border rounded text-truncate">
                              Only 50 Users
                            </span>
                          </div>
                          <p className="mb-3 text-truncate line-clamb-2">
                            Growing businesses managing recurring invoices &amp;
                            reports.
                          </p>
                          <Link
                            to="#"
                            className="d-flex align-items-center justify-content-center btn bg-primary border text-white rounded w-100 mb-3"
                          >
                            <i className="isax isax-bill me-1" /> Current Plan
                          </Link>
                          <div className="price-hdr">
                            <h6 className="fs-10 fw-semibold text-gray-9 me-2 ms-2 mb-0">
                              FEATURES
                            </h6>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              1 Business Account + 1 User
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Bulk downloads
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Multiple Price lists
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              User Activity
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Bulk edits
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Multiple Warehouses
                            </span>
                            <span className="text-dark d-flex align-items-center">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Online Store
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                    {/* end card */}
                  </div>
                  {/* end col */}
                  <div className="col-xl-3 col-lg-6 col-sm-12">
                    <div className="card border rounded mb-3">
                      <div className="card-body">
                        <div className="pricing-content mb-3">
                          <div className="mb-3">
                            <h6 className="fs-14 mb-0">Business</h6>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <h3 className="d-inline-flex align-items-center text-nowrap">
                              $299
                              <span className="fs-14 fw-normal text-gray-9 me-2">
                                /month
                              </span>
                            </h3>
                            <span className="badge badge-sm px-1 bg-info text-white border rounded">
                              Only 75 Users
                            </span>
                          </div>
                          <p className="mb-3 text-truncate line-clamb-2">
                            Best for Large sales teams requiring automation
                            &amp; integrations.
                          </p>
                          <Link
                            to="#"
                            className="d-flex align-items-center justify-content-center btn border taxt-gray-100 rounded w-100 mb-3"
                            data-bs-toggle="modal"
                            data-bs-target="#checkout"
                          >
                            <i className="isax isax-shopping-cart me-1" /> Buy
                            Plan
                          </Link>
                          <div className="price-hdr">
                            <h6 className="fs-10 fw-semibold text-gray-9 me-2 ms-2 mb-0">
                              FEATURES
                            </h6>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              POS Billing
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Batch &amp; Expiry
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Serial Number/ IMEI Tracking
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Subscription/ Recurring
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Product Grouping
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Additional CESS
                            </span>
                            <span className="text-dark d-flex align-items-center">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Bank Reconciliation
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                    {/* end card */}
                  </div>
                  {/* end col */}
                  <div className="col-xl-3 col-lg-6 col-sm-12">
                    <div className="card border rounded mb-3">
                      <div className="card-body">
                        <div className="pricing-content mb-3">
                          <div className="mb-3">
                            <h6 className="fs-14 mb-0">Enterprice</h6>
                          </div>
                          <div className="d-flex align-items-center mb-2">
                            <h3 className="d-inline-flex align-items-center">
                              $399
                              <span className="fs-14 fw-normal text-gray-9 me-2">
                                /month
                              </span>
                            </h3>
                            <span className="badge badge-sm px-1 bg-info text-white border rounded">
                              Unlimited
                            </span>
                          </div>
                          <p className="mb-3 text-truncate line-clamb-2">
                            Enterprises with AI insights &amp; advanced
                            workflows.
                          </p>
                          <Link
                            to="#"
                            className="d-flex align-items-center justify-content-center btn border taxt-gray-100 rounded w-100 mb-3"
                            data-bs-toggle="modal"
                            data-bs-target="#checkout"
                          >
                            <i className="isax isax-shopping-cart me-1" /> Buy
                            Plan
                          </Link>
                          <div className="price-hdr">
                            <h6 className="fs-10 fw-semibold text-gray-9 me-2 ms-2 mb-0">
                              FEATURES
                            </h6>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Add Custom Features
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Custom Column Linking
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Multi Businesses / Branches
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Online Store
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Shiprocket Integration
                            </span>
                            <span className="text-dark d-flex align-items-center mb-2">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Multiple Users
                            </span>
                            <span className="text-dark d-flex align-items-center">
                              <i className="isax isax-tick-circle5 text-success me-2" />
                              Multiple Warehouses
                            </span>
                          </div>
                        </div>
                      </div>
                      {/* end card body */}
                    </div>
                    {/* end card */}
                  </div>
                  {/* end col */}
                </div>
                {/* end row */}
              </div>
              {/* End Pricing */}
            </div>
          </div>
        </div>
      </div>
      {/* End Upgrade */}
      {/* Start Checkout */}
      <div className="modal fade" id="checkout">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Checkout</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body pb-0">
              <div className="mb-3">
                <div className="d-flex align-items-center mb-3">
                  <h6 className="fs-16 fw-semibold mb-0">Basic Information</h6>
                </div>
                {/* start row */}
                <div className="row">
                  <div className="col-lg-6">
                    <div className="border-bottom mb-3 pb-2">
                      {/* start row */}
                      <div className="row gx-3">
                        <div className="col-lg-6 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              First Name <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-6 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Last Name <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-6 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Email Address{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-6 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Mobile Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                    <div>
                      <div className="d-flex align-items-center mb-3">
                        <h6 className="fs-16 fw-semibold mb-0">
                          Address Information
                        </h6>
                      </div>
                      {/* start row */}
                      <div className="row gx-3">
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">Address</label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Country</label>
                            <select className="select">
                              <option>Select</option>
                              <option>United States of America</option>
                              <option>Canada</option>
                              <option>Germany</option>
                              <option>France</option>
                            </select>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">State</label>
                            <select className="select">
                              <option>Select</option>
                              <option>California</option>
                              <option>New York</option>
                              <option>Texas</option>
                              <option>Florida</option>
                            </select>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">City</label>
                            <select className="select">
                              <option>Select</option>
                              <option>Los Angeles</option>
                              <option>New York</option>
                              <option>Fresno</option>
                              <option>San Francisco</option>
                            </select>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">Postal Code</label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                  </div>
                  {/* end col */}
                  <div className="col-lg-6 d-flex">
                    <div className="d-flex flex-column justify-content-between flex-fill bg-light p-3 rounded-3">
                      <div className="card shadow-none border">
                        <div className="card-body">
                          <div className="mb-3">
                            <h6 className="fw-bold fs-16 mb-0">
                              Subscription Details
                            </h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="fs-12">Plan Name:</span>
                            <h6 className="fw-medium fs-13 mb-0">Basic</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="fs-12">Plan Amount:</span>
                            <h6 className="fw-medium fs-13 mb-0">$99.00</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between mb-2">
                            <span className="fs-12">Tax:</span>
                            <h6 className="fw-medium fs-13 mb-0">$0.00</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <span className="fs-12">Total:</span>
                            <h6 className="fw-medium fs-13 mb-0">$99.00</h6>
                          </div>
                        </div>
                        {/* end card body */}
                      </div>
                      {/* end card */}
                      <div>
                        <div className="bg-success-100 p-2 d-flex align-items-center justify-content-center mb-3">
                          <i className="isax isax-security-safe5 text-success fs-40 me-2" />
                          <div>
                            <p className="text-dark fw-semibold mb-0">
                              100% Cashback Guarantee
                            </p>
                            <p className="fs-13">We Protect Your Money</p>
                          </div>
                        </div>
                        <Link
                          to="#"
                          className="btn btn-primary w-100"
                          data-bs-toggle="modal"
                          data-bs-target="#success_modal"
                        >
                          Pay $99.00
                        </Link>
                      </div>
                    </div>
                  </div>
                  {/* end col */}
                </div>
                {/* end row */}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Checkout */}
      {/* Start Billing Success */}
      <div className="modal fade" id="success_modal" role="dialog">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body">
              <div className="text-center">
                <span className="avatar avatar-lg avatar-rounded bg-success mb-3">
                  <i className="isax isax-tick-circle5 fs-24" />
                </span>
                <h5 className="mb-2 fw-bold">Payment Successfully</h5>
                <p className="mb-3">
                  Your purchase of the Basic Plan has been completed with
                  Reference Number <Link to="#">#12559845</Link>
                </p>
                <div className="d-flex align-items-center flex-wrap gap-2 justify-content-center">
                  <Link
                    to={all_routes.customerPlansSettings}
                    className="btn btn-md btn-light"
                  >
                    Back to Plan
                  </Link>
                  <Link
                    to="#"
                    className="btn btn-md btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#purchase-details"
                  >
                    Purchase Details
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Billing Success */}
      {/* Start Invoice View Modal  */}
      <div id="purchase-details" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Preview</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <form action="#">
              <div className="modal-body">
                <div className="row">
                  <div className="mx-auto">
                    <div>
                      <div className="d-flex align-items-center justify-content-end flex-wrap row-gap-3 mb-3">
                        <div className="d-flex align-items-center flex-wrap row-gap-3">
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex align-items-center me-3"
                          >
                            <i className="isax isax-document-like me-1" />
                            Download PDF
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex align-items-center me-3"
                          >
                            <i className="isax isax-message-notif me-1" />
                            Send Email
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex align-items-center me-3"
                          >
                            <i className="isax isax-printer me-1" />
                            Print
                          </Link>
                        </div>
                      </div>
                      <div className="bg-light p-4 rounded position-relative mb-3">
                        <div className="position-absolute top-0 end-0">
                          <ImageWithBasePath
                            src="assets/img/bg/card-bg.png"
                            alt="User Img"
                          />
                        </div>
                        <div className="d-flex align-items-center justify-content-between border-bottom flex-wrap mb-3 pb-2">
                          <div className="mb-3">
                            <h4 className="mb-1">Invoice</h4>
                            <div className="d-flex align-items-center flex-wrap row-gap-3">
                              <div className="me-4">
                                <h6 className="fs-14 fw-semibold mb-1">
                                  Dreams Technologies Pvt Ltd.,
                                </h6>
                                <p>
                                  15 Hodges Mews, High Wycombe HP12 3JL, United
                                  Kingdom
                                </p>
                              </div>
                              <span>
                                <ImageWithBasePath
                                  src="assets/img/icons/not-paid.png"
                                  alt="User Img"
                                  width={48}
                                  height={48}
                                />
                              </span>
                            </div>
                          </div>
                          <div className="mb-3">
                            <ImageWithBasePath
                              src="assets/img/invoice-logo.svg"
                              className="invoice-logo-dark"
                              alt="img"
                            />
                            <ImageWithBasePath
                              src="assets/img/invoice-logo-white-2.svg"
                              className="invoice-logo-white"
                              alt="img"
                            />
                          </div>
                        </div>
                        <div className="row gy-3">
                          <div className="col-lg-4">
                            <div>
                              <h6 className="mb-2 fs-16 fw-semibold mb-0">
                                Invoice Details
                              </h6>
                              <div>
                                <p className="mb-1">
                                  Invoice Number :{" "}
                                  <span className="text-dark">INV215654</span>
                                </p>
                                <p className="mb-1">
                                  Issued On :{" "}
                                  <span className="text-dark">25 Jan 2025</span>
                                </p>
                                <p className="mb-1">
                                  Due Date :{" "}
                                  <span className="text-dark">31 Jan 2025</span>
                                </p>
                                <p className="mb-1">
                                  Recurring Invoice :{" "}
                                  <span className="text-dark">Monthly</span>
                                </p>
                                <span className="badge badge-danger">
                                  Due in 8 days
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-4">
                            <div>
                              <h6 className="mb-2 fs-16 fw-semibold">
                                Billing From
                              </h6>
                              <div>
                                <h6 className="fs-14 fw-semibold mb-1">
                                  Kanakku Invoice Management
                                </h6>
                                <p className="mb-1">
                                  15 Hodges Mews, HP12 3JL, United Kingdom
                                </p>
                                <p className="mb-1">Phone : +1 54664 75945</p>
                                <p className="mb-1">Email : info@example.com</p>
                                <p className="mb-1">GST : 243E45767889</p>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-4">
                            <div>
                              <h6 className="mb-2 fs-16 fw-semibold">
                                Billing To
                              </h6>
                              <div className="bg-white rounded p-3">
                                <div className="d-flex align-items-center mb-1">
                                  <div>
                                    <span className="avatar avatar-lg flex-shrink-0 me-2">
                                      <ImageWithBasePath
                                        src="assets/img/billing-icon.jpg"
                                        alt="User Img"
                                      />
                                    </span>
                                  </div>
                                  <p className="fs-14 fw-semibold text-dark">
                                    Timesquare Tech
                                  </p>
                                </div>
                                <p className="mb-1">
                                  299 Star Trek Drive, Florida, 3240, USA
                                </p>
                                <p className="mb-1">Phone : +1 54664 75945</p>
                                <p className="mb-1">Email : info@example.com</p>
                                <p className="mb-1">GST : 243E45767889</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <h6 className="mb-3">Product / Service Items</h6>
                        <div className="table-responsive table-nowrap rounded border-bottom-0 border">
                          <table className="table table-light">
                            <thead className="thead-dark">
                              <tr>
                                <th>#</th>
                                <th>Plan Name</th>
                                <th>Rate</th>
                                <th>Discount</th>
                                <th>Tax</th>
                                <th>Amount</th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td>1</td>
                                <td className="text-dark">Basic</td>
                                <td>$99.00</td>
                                <td>0%</td>
                                <td>$0.00</td>
                                <td>$99.00</td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div className="border-bottom mb-3">
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="d-flex align-items-center flex-wrap row-gap-3 mb-3">
                              <div className="me-3">
                                <p className="mb-2">Scan to the pay</p>
                                <span>
                                  <ImageWithBasePath
                                    src="assets/img/icons/qr.png"
                                    alt="User Img"
                                  />
                                </span>
                              </div>
                              <div>
                                <h6 className="mb-2">Bank Details</h6>
                                <div>
                                  <p className="mb-1">
                                    Bank Name :{" "}
                                    <span className="text-dark">ABC Bank</span>
                                  </p>
                                  <p className="mb-1">
                                    Account Number :{" "}
                                    <span className="text-dark">
                                      782459739212
                                    </span>
                                  </p>
                                  <p className="mb-1">
                                    IFSC Code :{" "}
                                    <span className="text-dark">
                                      ABC0001345
                                    </span>
                                  </p>
                                  <p className="mb-0">
                                    Payment Reference :{" "}
                                    <span className="text-dark">
                                      INV-20250220-001
                                    </span>
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="col-lg-6">
                            <div className="mb-3">
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold mb-0">
                                  Amount
                                </h6>
                                <h6 className="fs-14 fw-semibold mb-0">
                                  $99.00
                                </h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold mb-0">
                                  CGST (0%)
                                </h6>
                                <h6 className="fs-14 fw-semibold mb-0">
                                  $0.00
                                </h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold mb-0">
                                  SGST (0%)
                                </h6>
                                <h6 className="fs-14 fw-semibold mb-0">
                                  $0.00
                                </h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                                <h6 className="fs-14 fw-semibold mb-0">
                                  Discount (0%)
                                </h6>
                                <h6 className="fs-14 fw-semibold text-danger mb-0">
                                  - $0
                                </h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                                <h6 className="mb-0">Total (USD)</h6>
                                <h6 className="mb-0">$99.00</h6>
                              </div>
                              <div>
                                <h6 className="fs-14 fw-semibold mb-1">
                                  Total In Words
                                </h6>
                                <p>Ninety Nine Dollars</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-light d-flex align-items-center justify-content-between p-4 rounded card-bg">
                        <div>
                          <h6 className="fs-14 fw-semibold mb-1">
                            Dreams Technologies Pvt Ltd.,
                          </h6>
                          <p>
                            15 Hodges Mews, High Wycombe HP12 3JL, United
                            Kingdom
                          </p>
                        </div>
                        <div>
                          <ImageWithBasePath
                            src="assets/img/invoice-logo.svg"
                            className="invoice-logo-dark"
                            alt="img"
                          />
                          <ImageWithBasePath
                            src="assets/img/invoice-logo-white-2.svg"
                            className="invoice-logo-white"
                            alt="img"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Invoice View Modal */}
      {/* Start Delete */}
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
              <h6 className="mb-1">Delete Plane</h6>
              <p className="mb-3">Are you sure, you want to delete Plane?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.plansBillings} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete */}
      {/* Start Delete */}
      <div className="modal fade" id="delete_card">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/delete.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Delete Cards</h6>
              <p className="mb-3">Are you sure, you want to delete Cards?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.plansBillings} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete */}
    </>
  );
};

export default CustomerPlansSettings;
