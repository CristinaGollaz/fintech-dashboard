import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { DatePicker } from "antd";
import { all_routes } from "../../router/all_routes";

const Todo = () => {
  const getModalContainer = () => {
    const modalElement = document.getElementById("modal-datepicker");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
  };
  return (
    <>
      {/* ========================
        Start Page Content
      ========================= */}
      <div className="page-wrapper">
        <div className="content content-two">
          <div className="d-flex align-items-center todo-header gap-3 justify-content-between mb-3">
            <div className="add-item d-flex">
              <div className="page-title">
                <h4 className="mb-0">Todo</h4>
              </div>
            </div>
            <div className="d-flex align-items-center">
              <ul className="table-top-head flex-shrink-0 list-unstyled mb-0">
                <li>
                  <Link to={all_routes.todo} className="active">
                    <i className="ti ti-layout-grid" />
                  </Link>
                </li>
                <li>
                  <Link to={all_routes.todoList}>
                    <i className="ti ti-list-tree" />
                  </Link>
                </li>
              </ul>
              <div className="page-btn">
                <Link
                  to="#"
                  className="btn btn-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#add_todo"
                >
                  <i className="ti ti-circle-plus me-1" />
                  Create New
                </Link>
              </div>
            </div>
          </div>
          <div className="card shadow-none mb-0">
            <div className="card-body">
              <div className="row gy-3 mb-3">
                <div className="col-sm-4">
                  <div className="d-flex align-items-center">
                    <h6>Total Todo</h6>
                    <span className="badge badge-dark rounded-pill badge-xs ms-2">
                      +1
                    </span>
                  </div>
                </div>
                <div className="col-sm-8">
                  <div className="d-flex align-items-center justify-content-end">
                    <p className="mb-0 me-3 pe-3 border-end fs-14">
                      Total Task : <span className="text-dark"> 55 </span>
                    </p>
                    <p className="mb-0 me-3 pe-3 border-end fs-14">
                      Pending : <span className="text-dark"> 15 </span>
                    </p>
                    <p className="mb-0 fs-14">
                      Completed : <span className="text-dark"> 40 </span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <button
                  className="btn bg-primary-subtle border-dashed border-primary w-100 text-start"
                  data-bs-toggle="modal"
                  data-bs-target="#add_todo"
                >
                  <i className="ti ti-plus me-2" />
                  New task
                </button>
              </div>
              <div className="border-bottom mb-3">
                <div className="row">
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center flex-wrap row-gap-3 mb-3">
                      <h6 className="me-2">Priority</h6>
                      <ul
                        className="nav nav-pills border d-inline-flex p-1 rounded bg-light todo-tabs"
                        id="pills-tab"
                        role="tablist"
                      >
                        <li className="nav-item me-1" role="presentation">
                          <button
                            className="nav-link btn btn-sm btn-icon p-2 d-flex align-items-center justify-content-center w-auto active"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-home"
                            type="button"
                            role="tab"
                            aria-selected="true"
                          >
                            All
                          </button>
                        </li>
                        <li className="nav-item me-1" role="presentation">
                          <button
                            className="nav-link btn btn-sm btn-icon p-2 d-flex align-items-center justify-content-center w-auto"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-contact"
                            type="button"
                            role="tab"
                            aria-selected="false"
                          >
                            High
                          </button>
                        </li>
                        <li className="nav-item me-1" role="presentation">
                          <button
                            className="nav-link btn btn-sm btn-icon p-2 d-flex align-items-center justify-content-center w-auto"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-medium"
                            type="button"
                            role="tab"
                            aria-selected="false"
                          >
                            Medium
                          </button>
                        </li>
                        <li className="nav-item" role="presentation">
                          <button
                            className="nav-link btn btn-sm btn-icon p-2 d-flex align-items-center justify-content-center w-auto"
                            data-bs-toggle="pill"
                            data-bs-target="#pills-low"
                            type="button"
                            role="tab"
                            aria-selected="false"
                          >
                            Low
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="d-flex align-items-center justify-content-lg-end flex-wrap row-gap-3 mb-3">
                      <div className="input-icon-start input-icon position-relative me-2">
                        <span className="input-icon-addon">
                          <i className="ti ti-calendar text-gray-9" />
                        </span>
                        <DatePicker
                          className="form-control datetimepicker"
                          format={{
                            format: "DD-MM-YYYY",
                            type: "mask",
                          }}
                          getPopupContainer={getModalContainer}
                          placeholder="DD-MM-YYYY"
                          suffixIcon={null} 
                        />
                      </div>

                      <div className="dropdown me-2">
                        <Link
                          to="#"
                          className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                          data-bs-toggle="dropdown"
                        >
                          All Tags
                        </Link>
                        <ul className="dropdown-menu  dropdown-menu-end p-3">
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              All Tags
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              Internal
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              Projects
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              Meetings
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              Reminder
                            </Link>
                          </li>
                          <li>
                            <Link
                              to="#"
                              className="dropdown-item rounded-1"
                            >
                              Research
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div className="d-flex align-items-center">
                        <span className="d-inline-flex me-2">Sort By : </span>
                        <div className="dropdown">
                          <Link
                            to="#"
                            className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center border-0 bg-transparent p-0 text-dark pe-4"
                            data-bs-toggle="dropdown"
                          >
                            Created Date
                          </Link>
                          <ul className="dropdown-menu  dropdown-menu-end p-3">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item rounded-1"
                              >
                                Created Date
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item rounded-1"
                              >
                                Priority
                              </Link>
                            </li>
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item rounded-1"
                              >
                                Due Date
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="tab-content" id="pills-tabContent">
                <div
                  className="tab-pane fade show active"
                  id="pills-home"
                  role="tabpanel"
                >
                  <div
                    className="accordion todo-accordion"
                    id="accordionExample"
                  >
                    <div className="accordion-item mb-3 border-0">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingTwo">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseTwo"
                              aria-controls="collapseTwo"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-purple me-2" />
                                  </span>
                                  <h5 className="fw-semibold">High</h5>
                                  <span className="badge bg-light text-dark rounded-pill ms-2">
                                    15
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseTwo"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingTwo"
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush border-bottom pb-2">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 d-flex align-items-center rating-select">
                                      <i className="ti ti-star-filled filled" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Finalize project proposal
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      15 Jan 2025
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-success bg-success me-3">
                                      Projects
                                    </span>
                                    <span className="badge badge-soft-danger d-inline-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Onhold
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Submit to supervisor by EOD
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      25 May 2024
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-danger bg-danger me-3">
                                      Internal
                                    </span>
                                    <span className="badge badge-soft-secondary d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Inprogress
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3 todo-strike-content">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        defaultChecked
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Prepare presentation slides
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      15 Jan 2025
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Reminder
                                    </span>
                                    <span className="badge badge-soft-info d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Pending
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item mb-3 border-0">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingThree">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseThree"
                              aria-controls="collapseThree"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-warning me-2" />
                                  </span>
                                  <h5 className="fw-semibold">Medium</h5>
                                  <span className="badge bg-light text-dark rounded-pill ms-2">
                                    05
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseThree"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingThree"
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush border-bottom pb-2">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Check and respond to emails
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      Tomorrow
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Reminder
                                    </span>
                                    <span className="badge badge-soft-success align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Completed
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Coordinate with department head on
                                        progress
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      25 May 2024
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-danger bg-danger me-3">
                                      Internal
                                    </span>
                                    <span className="badge badge-soft-secondary d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Inprogress
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-06.jpg"
                                            alt="img"
                                          />
                                        </span>
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-09.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="accordion-item border-0 mb-3">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingFour">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseFour"
                              aria-controls="collapseFour"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-success me-2" />
                                  </span>
                                  <h5 className="fw-semibold">Low</h5>
                                  <span className="badge bg-light text-dark rounded-pill ms-2">
                                    24
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseFour"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingFour"
                        data-bs-parent="#accordionExample"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Plan tasks for the next day
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      Today
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Social
                                    </span>
                                    <span className="badge badge-soft-info d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Pending
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-contact"
                  role="tabpanel"
                >
                  <div className="accordion todo-accordion">
                    <div className="accordion-item mb-3 border-0">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingSix">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseSix"
                              aria-controls="collapseSix"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-purple me-2" />
                                  </span>
                                  <h5 className="fw-semibold">High</h5>
                                  <span className="badge text-dark bg-light rounded-pill ms-2">
                                    15
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseSix"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingSix"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star-filled filled" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Finalize project proposal
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      15 Jan 2025
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-success bg-success me-3">
                                      Projects
                                    </span>
                                    <span className="badge badge-soft-danger d-inline-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Onhold
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Submit to supervisor by EOD
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      25 May 2024
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-danger bg-danger me-3">
                                      Internal
                                    </span>
                                    <span className="badge badge-soft-secondary d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Inprogress
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3 todo-strike-content">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                        defaultChecked
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Prepare presentation slides
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      15 Jan 2025
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Reminder
                                    </span>
                                    <span className="badge badge-soft-info d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Pending
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-medium"
                  role="tabpanel"
                >
                  <div className="accordion todo-accordion">
                    <div className="accordion-item mb-3 border-0">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingSeven">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseSeven"
                              aria-controls="collapseSeven"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-warning me-2" />
                                  </span>
                                  <h5 className="fw-semibold">Medium</h5>
                                  <span className="badge text-dark bg-light rounded-pill ms-2">
                                    05
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseSeven"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingSeven"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Check and respond to emails
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      Tomorrow
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Reminder
                                    </span>
                                    <span className="badge badge-soft-success align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Completed
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Coordinate with department head on
                                        progress
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      25 May 2024
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge badge-danger bg-danger me-3">
                                      Internal
                                    </span>
                                    <span className="badge badge-soft-secondary d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Inprogress
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-06.jpg"
                                            alt="img"
                                          />
                                        </span>
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-09.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="tab-pane fade" id="pills-low" role="tabpanel">
                  <div className="accordion todo-accordion">
                    <div className="accordion-item mb-3 border-0">
                      <div className="row align-items-center mb-3 row-gap-3">
                        <div className="col-lg-4 col-sm-6">
                          <div className="accordion-header" id="headingEight">
                            <div
                              className="accordion-button bg-transparent"
                              data-bs-toggle="collapse"
                              data-bs-target="#collapseEight"
                              aria-controls="collapseEight"
                            >
                              <div className="d-flex align-items-center w-100">
                                <div className="me-2">
                                  <Link to="#">
                                    <span>
                                      <i className="fas fa-chevron-down" />
                                    </span>
                                  </Link>
                                </div>
                                <div className="d-flex align-items-center">
                                  <span>
                                    <i className="ti ti-square-rounded text-success me-2" />
                                  </span>
                                  <h5 className="fw-semibold">Low</h5>
                                  <span className="badge text-dark bg-light rounded-pill ms-2">
                                    24
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-8 col-sm-6">
                          <div className="d-flex align-items-center justify-content-sm-end">
                            <Link
                              to="#"
                              className="btn btn-light me-2"
                              data-bs-toggle="modal"
                              data-bs-target="#add_todo"
                            >
                              <i className="ti ti-circle-plus me-2" />
                              Add New
                            </Link>
                            <Link to="#" className="btn btn-white border">
                              See All <i className="ti ti-arrow-right ms-2" />
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div
                        id="collapseEight"
                        className="accordion-collapse collapse show"
                        aria-labelledby="headingEight"
                      >
                        <div className="accordion-body">
                          <div className="list-group list-group-flush">
                            <div className="list-group-item list-item-hover border rounded mb-2 p-3">
                              <div className="row align-items-center row-gap-3">
                                <div className="col-lg-6 col-md-7">
                                  <div className="todo-inbox-check d-flex align-items-center flex-wrap row-gap-3">
                                    <span className="me-2 d-flex align-items-center">
                                      <i className="ti ti-grid-dots text-dark" />
                                    </span>
                                    <div className="form-check form-check-md me-2">
                                      <input
                                        className="form-check-input"
                                        type="checkbox"
                                      />
                                    </div>
                                    <span className="me-2 rating-select d-flex align-items-center">
                                      <i className="ti ti-star" />
                                    </span>
                                    <div className="strike-info">
                                      <h4 className="fs-14">
                                        Plan tasks for the next day
                                      </h4>
                                    </div>
                                    <span className="badge bg-transparent-dark text-dark rounded-pill ms-2">
                                      <i className="ti ti-calendar me-1" />
                                      Today
                                    </span>
                                  </div>
                                </div>
                                <div className="col-lg-6 col-md-5">
                                  <div className="d-flex align-items-center justify-content-md-end flex-wrap row-gap-3">
                                    <span className="badge bg-info me-3">
                                      Social
                                    </span>
                                    <span className="badge badge-soft-info d-flex align-items-center me-3">
                                      <i className="fas fa-circle fs-6 me-1" />
                                      Pending
                                    </span>
                                    <div className="d-flex align-items-center">
                                      <div className="avatar-list-stacked avatar-group-sm">
                                        <span className="avatar avatar-rounded">
                                          <ImageWithBasePath
                                            className="border border-white"
                                            src="assets/img/profiles/avatar-01.jpg"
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
                                      </div>
                                      <div className="dropdown ms-2">
                                        <Link
                                          to="#"
                                          className="d-inline-flex align-items-center"
                                          data-bs-toggle="dropdown"
                                        >
                                          <i className="ti ti-dots-vertical" />
                                        </Link>
                                        <ul className="dropdown-menu dropdown-menu-end p-3">
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#add_todo"
                                            >
                                              <i className="ti ti-edit me-2" />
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
                                              <i className="ti ti-trash me-2" />
                                              Delete
                                            </Link>
                                          </li>
                                          <li>
                                            <Link
                                              to="#"
                                              className="dropdown-item rounded-1"
                                              data-bs-toggle="modal"
                                              data-bs-target="#view_todo"
                                            >
                                              <i className="ti ti-eye me-2" />
                                              View
                                            </Link>
                                          </li>
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <Link to="#" className="btn btn-primary">
                  <i className="ti ti-loader me-2" />
                  Load More
                </Link>
              </div>
            </div>
            {/* card body end */}
          </div>
          {/* card end */}
        </div>
        {/* Footer*/}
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
        {/* /Footer*/}
      </div>
      {/* ========================
        End Page Content
      ========================= */}
    </>
  );
};

export default Todo;
