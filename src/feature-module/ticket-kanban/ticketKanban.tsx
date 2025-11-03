
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const TicketKanban = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content content-two">
          {/* Breadcrumb Start*/}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Tickets Kanban View</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="d-flex align-items-center">
                <Link
                  to={all_routes.ticketsList}
                  className="btn btn-white p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-menu-1" />
                </Link>
                <Link
                  to={all_routes.tickets}
                  className="btn btn-white p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-grid-25" />
                </Link>
                <Link
                  to={all_routes.ticketKanban}
                  className="btn btn-primary p-2 d-inline-flex align-items-center justify-content-center me-2"
                >
                  <i className="isax isax-kanban" />
                </Link>
              </div>
              <div className="dropdown me-1">
                <Link
                  to="#"
                  className="btn btn-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link
                      className="dropdown-item"
                      to="#"
                      data-bs-toggle="tab"
                      data-bs-target="#tab"
                    >
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="dropdown-item"
                      to="#"
                      data-bs-toggle="tab"
                      data-bs-target="#tab"
                    >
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
            <div className="col-xl-3 col-lg-4 col-md-6">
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
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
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
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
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
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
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
                {/* card body end */}
              </div>
              {/* card end */}
            </div>
          </div>
          {/* row end */}
          {/* Tabs Start*/}
          <ul className="nav nav-tabs nav-bordered mb-3 gap-2">
            <li className="nav-item">
              <Link
                className="nav-link active"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#All_tab"
              >
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#Open_tab"
              >
                Open
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#Resolved_tab"
              >
                Resolved
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#Pending_tab"
              >
                Pending
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#Closed_tab"
              >
                Closed
              </Link>
            </li>
          </ul>
          <div className="tab-content" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="All_tab"
              role="tabpanel"
            >
              <div className="d-flex align-items-start overflow-auto project-status flex-wrap flex-lg-nowrap flex-md-nowrap">
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-soft-pink p-1 d-flex rounded-circle me-2">
                          <span className="bg-info rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Open</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          5
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-transparent-primary p-1 d-flex rounded-circle me-2">
                          <span className="bg-primary rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Pending</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          9
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-soft-danger p-1 d-flex rounded-circle me-2">
                          <span className="bg-danger rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Closed</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          7
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
                <div className="p-3 rounded bg-light w-100">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-transparent-success p-1 d-flex rounded-circle me-2">
                          <span className="bg-success rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Resolved</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          7
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-6" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="Open_tab" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status flex-wrap flex-lg-nowrap flex-md-nowrap">
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-soft-pink p-1 d-flex rounded-circle me-2">
                          <span className="bg-info rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Open</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          5
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="Resolved_tab" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status pb-3 flex-wrap flex-lg-nowrap flex-md-nowrap">
                <div className="p-3 rounded bg-light w-100">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-transparent-success p-1 d-flex rounded-circle me-2">
                          <span className="bg-success rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Resolved</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          7
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-6" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="Pending_tab" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status pb-3 flex-wrap flex-lg-nowrap flex-md-nowrap">
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-transparent-primary p-1 d-flex rounded-circle me-2">
                          <span className="bg-primary rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Pending</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          9
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-warning fs-10 text-warning fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-warning me-1 fs-5" />{" "}
                                Pending
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="tab-pane fade" id="Closed_tab" role="tabpanel">
              <div className="d-flex align-items-start overflow-auto project-status pb-3 flex-wrap flex-lg-nowrap flex-md-nowrap">
                <div className="p-3 rounded bg-light w-100 me-3">
                  <div className="bg-white border p-2 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="bg-soft-danger p-1 d-flex rounded-circle me-2">
                          <span className="bg-danger rounded-circle d-block p-1" />
                        </span>
                        <h6 className="me-2 fs-16 fw-semibold">Closed</h6>
                        <span className="badge bg-light rounded-circle fs-10 avatar avatar-xs text-dark">
                          7
                        </span>
                      </div>
                      <div className="dropdown">
                        <Link
                          to="#"
                          className="d-inline-flex align-items-center btn btn-white border-0"
                          data-bs-toggle="dropdown"
                        >
                          <i className="isax isax-more" />
                        </Link>
                        <ul className="dropdown-menu dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              <i className="isax isax-edit me-2" />
                              Edit
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                              data-bs-toggle="modal"
                              data-bs-target="#delete_modal"
                            >
                              <i className="isax isax-trash me-2" />
                              Delete
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="kanban-drag-wrap">
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-light badge-sm border-info d-flex align-items-center justify-content-center text-info fs-12 fw-medium">
                                Low
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Support For Theme
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div className="card kanban-card mb-2">
                        <div className="card-body">
                          <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-2">
                            <div className="d-flex align-items-center">
                              <span className="badge bg-soft-orange badge-sm border d-flex align-items-center justify-content-center text-orange fs-12 fw-medium text-danger">
                                Medium
                              </span>
                            </div>
                            <div className="dropdown">
                              <Link
                                to="#"
                                className="d-inline-flex align-items-center bg-white rounded-circle p-1 border justify-content-center"
                                data-bs-toggle="dropdown"
                              >
                                <i className="isax isax-more d-flex align-items-center justify-content-center text-gray-5" />
                              </Link>
                              <ul className="dropdown-menu dropdown-menu-end p-3">
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                  >
                                    <i className="isax isax-edit me-2" />
                                    Edit
                                  </Link>
                                </li>
                                <li>
                                  <Link
                                    to="#"
                                    className="dropdown-item rounded-1"
                                    data-bs-toggle="modal"
                                    data-bs-target="#delete_modal"
                                  >
                                    <i className="isax isax-trash me-2" />
                                    Delete
                                  </Link>
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div className="d-flex align-items-start mb-3 border-bottom border-1 border-light pb-3 mb-3 flex-column">
                            <h6 className="d-flex align-items-center mb-3">
                              Verify your email
                            </h6>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge badge-sm badge-soft-light border fs-10 text-dark">
                                {" "}
                                #1234
                              </span>
                              <span className="badge badge-sm badge-soft-primary fs-10 text-primary fw-medium d-flex align-items-center justify-content-center">
                                {" "}
                                <i className="fa-solid fa-circle text-primary me-1 fs-5" />{" "}
                                Open
                              </span>
                            </div>
                          </div>
                          <div className="d-flex align-items-center justify-content-between">
                            <div className="avatar-list-stacked avatar-group-sm me-3">
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-10.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-08.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-07.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-02.jpg"
                                  alt="img"
                                />
                              </span>
                              <span className="avatar avatar-rounded">
                                <ImageWithBasePath
                                  className="border border-white"
                                  src="assets/img/profiles/avatar-03.jpg"
                                  alt="img"
                                />
                              </span>
                              <Link
                                to="#"
                                className="avatar avatar-rounded bg-primary fs-12 text-white"
                              >
                                1+
                              </Link>
                            </div>
                            <div className="d-flex align-items-center fs-12 text-gray-9">
                              <i className="isax isax-calendar-2 text-gray-5 fs-14 me-1" />
                              30 Jan 2025
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <Link
                      to="#"
                      className="btn btn-white border border-dashed d-flex align-items-center justify-content-center"
                    >
                      <i className="isax isax-add-circle text-gray-9 fs-13 me-1" />{" "}
                      New Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Tabs End */}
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
			End Page Content
		========================= */}
    </>
  );
};

export default TicketKanban;
