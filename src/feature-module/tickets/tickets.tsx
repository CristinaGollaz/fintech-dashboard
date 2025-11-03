
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const Tickets = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content content-two">
          {/* Breadcrumb Start */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Tickets</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="d-flex align-items-center">
                <Link
                  to={all_routes.ticketsList}
                  className="btn btn-outline-white p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-menu-1" />
                </Link>
                <Link
                  to={all_routes.tickets}
                  className="btn btn-primary p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-grid-25" />
                </Link>
                <Link
                  to={all_routes.ticketKanban}
                  className="btn btn-outline-white p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-kanban" />
                </Link>
              </div>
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
              <div>
                <Link
                  to={all_routes.createInvoices}
                  className="btn btn-primary d-flex align-items-center"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Ticket
                </Link>
              </div>
            </div>
          </div>
          {/* Breadcrumb End */}
          {/* row start */}
          <div className="row">
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Total Tickets</p>
                      <h6 className="fs-16 fw-semibold">298</h6>
                    </div>
                    <div>
                      <span className="avatar bg-primary rounded-circle">
                        <i className="isax isax-receipt-item" />
                      </span>
                    </div>
                  </div>
                  <p className="fs-13 mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      5.62%
                    </span>
                    from last month
                  </p>
                  <span className="position-absolute end-0 bottom-0">
                    <ImageWithBasePath
                      src="assets/img/bg/card-overlay-01.svg"
                      alt="User Img"
                    />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Completed Tickets</p>
                      <h6 className="fs-16 fw-semibold">185</h6>
                    </div>
                    <div>
                      <span className="avatar bg-success rounded-circle">
                        <i className="isax isax-tick-circle" />
                      </span>
                    </div>
                  </div>
                  <p className="fs-13 mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      11.4%
                    </span>{" "}
                    from last month
                  </p>
                  <span className="position-absolute end-0 bottom-0">
                    <ImageWithBasePath
                      src="assets/img/bg/card-overlay-02.svg"
                      alt="User Img"
                    />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">In Progress Tickets</p>
                      <h6 className="fs-16 fw-semibold">32</h6>
                    </div>
                    <div>
                      <span className="avatar bg-warning rounded-circle">
                        <i className="isax isax-timer" />
                      </span>
                    </div>
                  </div>
                  <p className="fs-13 mb-0">
                    <span className="text-success">
                      <i className="isax isax-send text-success me-1" />
                      8.52%
                    </span>{" "}
                    from last month
                  </p>
                  <span className="position-absolute end-0 bottom-0">
                    <ImageWithBasePath
                      src="assets/img/bg/card-overlay-03.svg"
                      alt="User Img"
                    />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-6 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Closed Tickets</p>
                      <h6 className="fs-16 fw-semibold">24</h6>
                    </div>
                    <div>
                      <span className="avatar bg-danger rounded-circle">
                        <i className="isax isax-information" />
                      </span>
                    </div>
                  </div>
                  <p className="fs-13 mb-0">
                    <span className="text-danger">
                      <i className="isax isax-received text-danger me-1" />
                      7.45%
                    </span>{" "}
                    from last month
                  </p>
                  <span className="position-absolute end-0 bottom-0">
                    <ImageWithBasePath
                      src="assets/img/bg/card-overlay-04.svg"
                      alt="User Img"
                    />
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* row end */}
          <ul className="nav nav-tabs nav-bordered mb-3 ticket-list-tab">
            <li className="nav-item">
              <Link
                className="nav-link active"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab-1"
              >
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab-2"
              >
                Open
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab-3"
              >
                Resolved
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab-4"
              >
                Pending
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab-5"
              >
                Closed
              </Link>
            </li>
          </ul>
          <div className="tab-content" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="tab-1"
              role="tabpanel"
            >
              <div className="d-flex align-items-start overflow-auto project-status">
                <div className="rounded w-100">
                  <div className="kanban-drag-wrap">
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold">
                              Support For Theme
                            </h6>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-success me-2" />
                              Resolved
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Our support ticket system ensures quick resolution for
                          your queries. Easily submit tickets for technical
                          issues, billing inquiries, or feature requests. Track
                          your ticket status in real-time and receive prompt
                          assistance from our support team. Stay organized and
                          get the help you need efficiently.
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-sm d-flex align-items-center justify-content-center me-3">
                            Medium
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1 text-gray-9" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Verify your email
                            </h6>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-warning me-2" />
                              Pending
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Please verify your email to activate your account and
                          access all features. Click the verification link sent
                          to your inbox. If you haven’t received it, check your
                          spam folder or request a new link. Secure your account
                          and start managing your finances effortlessly!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-sm d-flex align-items-center justify-content-center me-3">
                            High
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1 text-gray-9" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Calling for help
                            </h6>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-success me-2" />
                              Open
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          If you require immediate support, don't hesitate to
                          call our help center. Our dedicated team is available
                          to assist with technical issues, billing inquiries,
                          and general questions. Contact us for quick and
                          reliable support to keep your accounting operations
                          running smoothly!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-primary badge-sm d-flex align-items-center justify-content-center me-3">
                            low
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1 text-gray-9" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                    <div className="card kanban-card mb-0">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Management
                            </h6>
                            <span className="badge badge-soft-light text-dark badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-dark me-2" />
                              Closed
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Streamline your business operations with smart
                          financial management tools. Automate invoicing, track
                          expenses, generate reports, and stay tax-compliant
                          with ease. Manage everything from one centralized
                          platform, ensuring efficiency, accuracy, and growth.
                          Take control of your finances and focus on what truly
                          matters—your business success!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-sm d-flex align-items-center justify-content-center me-3">
                            Medium
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1 text-gray-9" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="tab-2" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status">
                <div className="p-3 rounded w-100 me-3">
                  <div className="kanban-drag-wrap">
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Calling for help
                            </h6>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-success me-2" />
                              Open
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          If you require immediate support, don't hesitate to
                          call our help center. Our dedicated team is available
                          to assist with technical issues, billing inquiries,
                          and general questions. Contact us for quick and
                          reliable support to keep your accounting operations
                          running smoothly!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-primary badge-sm d-flex align-items-center justify-content-center me-3">
                            low
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1 " />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="tab-3" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status">
                <div className="p-3 rounded w-100 me-3">
                  <div className="kanban-drag-wrap">
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Support For Theme
                            </h6>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-success me-2" />
                              Resolved
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Our support ticket system ensures quick resolution for
                          your queries. Easily submit tickets for technical
                          issues, billing inquiries, or feature requests. Track
                          your ticket status in real-time and receive prompt
                          assistance from our support team. Stay organized and
                          get the help you need efficiently.
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-sm d-flex align-items-center justify-content-center me-3">
                            Medium
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="tab-4" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status">
                <div className="p-3 rounded w-100 me-3">
                  <div className="kanban-drag-wrap">
                    <div className="card kanban-card mb-3">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold text-capitalize">
                              Verify your email
                            </h6>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-warning me-2" />
                              Pending
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Please verify your email to activate your account and
                          access all features. Click the verification link sent
                          to your inbox. If you haven’t received it, check your
                          spam folder or request a new link. Secure your account
                          and start managing your finances effortlessly!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-sm d-flex align-items-center justify-content-center me-3">
                            High
                          </span>
                          <span className="badge badge-soft-light text-dark badge-sm d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span className="fs-12 text-gray-9">
                            <i className="isax isax-message-text me-1" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="tab-5" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status">
                <div className="p-3 rounded w-100 me-3">
                  <div className="kanban-drag-wrap">
                    <div className="card kanban-card mb-0">
                      <div className="card-body">
                        <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
                          <div className="d-flex align-items-center">
                            <h6 className="fs-14 me-2 fw-semibold">
                              Management
                            </h6>
                            <span className="badge badge-soft-light text-dark badge-sm d-inline-flex align-items-center">
                              <span className="badge-dot bg-dark me-2" />
                              Closed
                            </span>
                          </div>
                          <span className="d-flex align-items-center text-gray-9 fs-12">
                            <i className="isax isax-clock me-1" />
                            Just Now
                          </span>
                        </div>
                        <p>
                          Streamline your business operations with smart
                          financial management tools. Automate invoicing, track
                          expenses, generate reports, and stay tax-compliant
                          with ease. Manage everything from one centralized
                          platform, ensuring efficiency, accuracy, and growth.
                          Take control of your finances and focus on what truly
                          matters—your business success!
                        </p>
                        <div className="d-flex align-items-center">
                          <span className="badge badge-soft-danger badge-xs d-flex align-items-center justify-content-center me-3">
                            Medium
                          </span>
                          <span className="badge badge-soft-light text-dark badge-xs d-flex align-items-center justify-content-center me-3">
                            #1234
                          </span>
                          <span>
                            <i className="isax isax-message-text me-1" />
                            14
                          </span>
                        </div>
                      </div>
                      {/* card body end */}
                    </div>
                    {/* card end */}
                  </div>
                </div>
              </div>
            </div>
          </div>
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
			Start Page Content
		========================= */}
    </>
  );
};

export default Tickets;
