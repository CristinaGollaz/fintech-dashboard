import { useState } from "react";
import { Link } from "react-router";
import { testimonialsListData } from "../../core/json/testimonialsListData";
import { all_routes } from "../router/all_routes";
import SearchInput from "../../core/common/dataTable/dataTableSearch";
import Datatable from "../../core/common/dataTable";
import { fliterStatus, rating } from "../../core/common/selectOption";
import CommonSelect from "../../core/common/common-select/commonSelect";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { DatePicker } from "antd";

const Testimonials = () => {
  const data = testimonialsListData;
  const columns = [
    {
      title: "Customer",
      dataIndex: "Customer",
      render: (text: string, render: any) => (
        <div className="d-flex align-items-center">
          <Link
            to={all_routes.customerDetails}
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
          >
            <ImageWithBasePath
              src={`assets/img/profiles/${render.img}`}
              className="rounded-circle"
              alt="img"
            />
          </Link>
          <div>
            <h6 className="fs-14 fw-medium mb-0">
              <Link to={all_routes.customerDetails}>{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Customer.length - b.Customer.length,
    },
    {
      title: "Rating",
      dataIndex: "Rating",
      render: () => (
        <>
          <i className="isax isax-star-15 text-warning" />
          <i className="isax isax-star-15 text-warning" />
          <i className="isax isax-star-15 text-warning" />
          <i className="isax isax-star-15 text-warning" />
          <i className="isax isax-star-15 text-warning" />
        </>
      ),
      sorter: (a: any, b: any) => a.Rating.length - b.Rating.length,
    },
    {
      title: "Content",
      dataIndex: "Content",
      sorter: (a: any, b: any) => a.Content.length - b.Content.length,
    },
    {
      title: "Created On",
      dataIndex: "Created_On",
      sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span
          className={`badge ${
            text === "active" ? "badge-soft-success" : "badge-soft-danger"
          }  d-inline-flex align-items-center`}
        >
             <i
            className={`isax ${
              text === "active" ? "isax-document-sketch5" : "isax-document-sketch5"
            }  me-1`}
          />
          {text}{" "}
         
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      dataIndex: "action",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="isax isax-more" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to={all_routes.testimonials}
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
      ),
      sorter: (a: any, b: any) => a.action.length - b.action.length,
    },
  ];

  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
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
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Testimonials</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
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
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_modal"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Testimonials
                </Link>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          {/* Table Search Start */}
          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="table-search d-flex align-items-center mb-0">
                  <div className="search-input">
                    <Link to="#" className="btn-searchset">
                      <i className="isax isax-search-normal fs-12" />
                    </Link>
                    <SearchInput value={searchText} onChange={handleSearch} />
                  </div>
                </div>
                <Link
                  className="btn btn-outline-white fw-normal d-inline-flex align-items-center"
                  to="#"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#customcanvas"
                >
                  <i className="isax isax-filter me-1" />
                  Filter
                </Link>
              </div>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                  >
                    <i className="isax isax-sort me-1" />
                    Sort By : <span className="fw-normal ms-1">Latest</span>
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu-end">
                    <li>
                      <Link to="#" className="dropdown-item">
                        Latest
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item">
                        Oldest
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* Table Search End */}
          {/* Table List Start */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* /Table List */}
          {/* Start Filter */}
          <div
            className="offcanvas offcanvas-offset offcanvas-end"
            tabIndex={-1}
            id="customcanvas"
          >
            <div className="offcanvas-header d-block pb-0">
              <div className="border-bottom d-flex align-items-center justify-content-between pb-3">
                <h6 className="offcanvas-title">Filter</h6>
                <button
                  type="button"
                  className="btn-close btn-close-modal custom-btn-close"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                >
                  <i className="fa-solid fa-x" />
                </button>
              </div>
              <div className="mb-3">
                <label className="form-label">Ratings</label>
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="true"
                  >
                    Select
                  </Link>
                  <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                    <ul className="mb-3">
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning" />
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15" />
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15" />
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15" />
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="isax isax-star-15 text-warning me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15 me-1" />
                          <i className="isax isax-star-15" />
                        </label>
                      </li>
                    </ul>
                    <div className="row g-2">
                      <div className="col-6">
                        <Link
                          to="#"
                          className="btn btn-outline-white w-100 close-filter"
                        >
                          Cancel
                        </Link>
                      </div>
                      <div className="col-6">
                        <Link to="#" className="btn btn-primary w-100">
                          Select
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label">Date Range</label>
                <div className="input-group position-relative">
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
                  <span className="input-icon-addon fs-16 text-gray-9">
                    <i className="isax isax-calendar-2" />
                  </span>
                </div>
              </div>
              <div className="mb-0">
                <label className="form-label">Status</label>
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="true"
                  >
                    Select
                  </Link>
                  <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                    <ul>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="fa-solid fa-circle fs-6 text-success me-1" />
                          Active
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                          Inactive
                        </label>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="offcanvas-footer">
                <div className="row g-2">
                  <div className="col-6">
                    <Link to="#" className="btn btn-outline-white w-100">
                      Reset
                    </Link>
                  </div>
                  <div className="col-6">
                    <button
                      data-bs-dismiss="offcanvas"
                      className="btn btn-primary w-100"
                      id="filter-submit"
                    >
                      Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End Filter */}
          {/* Start Add Modal  */}
          <div id="add_modal" className="modal fade">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h4 className="modal-title">Add New Testimonial</h4>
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
                      <span className="text-gray-9 fw-bold mb-2 d-flex">
                        Image
                      </span>
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                          <i className="isax isax-image text-primary fs-24" />
                        </div>
                        <div className="d-inline-flex flex-column align-items-start">
                          <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                            <i className="isax isax-image me-1" />
                            Upload Image
                            <input
                              type="file"
                              className="form-control image-sign"
                              multiple
                            />
                          </div>
                          <span className="text-gray-9">
                            JPG or PNG format, not exceeding 5MB.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Customer<span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Date<span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Rating<span className="text-danger">*</span>
                          </label>
                          <CommonSelect
                            options={rating}
                            className="select"
                            defaultValue={rating[0]}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Status <span className="text-danger">*</span>
                          </label>
                          <CommonSelect
                            options={fliterStatus}
                            className="select"
                            defaultValue={fliterStatus[0]}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="mb-0">
                          <label className="form-label">
                            Content<span className="text-danger">*</span>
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
                    <button type="button" className="btn btn-primary">
                      Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          {/* End Add Modal  */}
          {/* End Edit Modal  */}
          <div id="edit_modal" className="modal fade">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header">
                  <h4 className="modal-title">Edit Testimonial</h4>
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
                      <span className="text-gray-9 fw-bold mb-2 d-flex">
                        Image
                      </span>
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                          <div className="position-relative d-flex align-items-center">
                            <ImageWithBasePath
                              src="assets/img/products/product-05.jpg"
                              className="avatar avatar-xl"
                              alt="User Img"
                            />
                            <Link
                              to="#"
                              className="rounded-trash trash-top d-flex align-items-center justify-content-center"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        <div className="d-inline-flex flex-column align-items-start">
                          <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                            <i className="isax isax-image me-1" />
                            Upload Image
                            <input
                              type="file"
                              className="form-control image-sign"
                              multiple
                            />
                          </div>
                          <span className="text-gray-9">
                            JPG or PNG format, not exceeding 5MB.
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Customer<span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Date<span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Rating<span className="text-danger">*</span>
                          </label>
                          <CommonSelect
                            options={rating}
                            className="select"
                            defaultValue={rating[1]}
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="mb-3">
                          <label className="form-label">
                            Status <span className="text-danger">*</span>
                          </label>
                          <CommonSelect
                            options={fliterStatus}
                            className="select"
                            defaultValue={fliterStatus[1]}
                          />
                        </div>
                      </div>
                      <div className="col-md-12">
                        <div className="mb-0">
                          <label className="form-label">
                            Content<span className="text-danger">*</span>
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
                    <button type="button" className="btn btn-primary">
                      Changes
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          {/* End Edit Modal  */}
          {/* Start Delete Modal  */}
          <div className="modal fade" id="delete_modal">
            <div className="modal-dialog modal-dialog-centered modal-sm">
              <div className="modal-content">
                <div className="modal-body text-center">
                  <div className="mb-3">
                    <label className="form-label">Customer</label>
                    <div className="dropdown">
                      <Link
                        to="#"
                        className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                        data-bs-toggle="dropdown"
                        data-bs-auto-close="outside"
                        aria-expanded="true"
                      >
                        Select
                      </Link>
                      <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                        <div className="mb-3">
                          <div className="input-icon-start position-relative">
                            <span className="input-icon-addon fs-12">
                              <i className="isax isax-search-normal" />
                            </span>
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              placeholder="Search"
                            />
                          </div>
                        </div>
                        <ul className="mb-3">
                          <li className="d-flex align-items-center justify-content-between mb-3">
                            <label className="d-inline-flex align-items-center text-gray-9">
                              <input
                                className="form-check-input select-all m-0 me-2"
                                type="checkbox"
                              />
                              Select All
                            </label>
                            <Link
                              to="#"
                              className="link-danger fw-medium text-decoration-underline"
                            >
                              Reset
                            </Link>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <span className="avatar avatar-sm rounded-circle me-2">
                                <ImageWithBasePath
                                  src="assets/img/profiles/avatar-28.jpg"
                                  className="flex-shrink-0 rounded-circle"
                                  alt="img"
                                />
                              </span>
                              Emily Clark
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <span className="avatar avatar-sm rounded-circle me-2">
                                <ImageWithBasePath
                                  src="assets/img/profiles/avatar-29.jpg"
                                  className="flex-shrink-0 rounded-circle"
                                  alt="img"
                                />
                              </span>
                              John Carter
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <span className="avatar avatar-sm rounded-circle me-2">
                                <ImageWithBasePath
                                  src="assets/img/profiles/avatar-12.jpg"
                                  className="flex-shrink-0 rounded-circle"
                                  alt="img"
                                />
                              </span>
                              Sophia White
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <span className="avatar avatar-sm rounded-circle me-2">
                                <ImageWithBasePath
                                  src="assets/img/profiles/avatar-06.jpg"
                                  className="flex-shrink-0 rounded-circle"
                                  alt="img"
                                />
                              </span>
                              Sophia White
                            </label>
                          </li>
                        </ul>
                        <div className="row g-2">
                          <div className="col-6">
                            <Link
                              to="#"
                              className="btn btn-outline-white w-100 close-filter"
                            >
                              Cancel
                            </Link>
                          </div>
                          <div className="col-6">
                            <Link to="#" className="btn btn-primary w-100">
                              Select
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Ratings</label>
                    <div className="dropdown">
                      <Link
                        to="#"
                        className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                        data-bs-toggle="dropdown"
                        data-bs-auto-close="outside"
                        aria-expanded="true"
                      >
                        Select
                      </Link>
                      <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                        <ul className="mb-3">
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning" />
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15" />
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15" />
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15" />
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="isax isax-star-15 text-warning me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15 me-1" />
                              <i className="isax isax-star-15" />
                            </label>
                          </li>
                        </ul>
                        <div className="row g-2">
                          <div className="col-6">
                            <Link
                              to="#"
                              className="btn btn-outline-white w-100 close-filter"
                            >
                              Cancel
                            </Link>
                          </div>
                          <div className="col-6">
                            <Link to="#" className="btn btn-primary w-100">
                              Select
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Date Range</label>
                    <div className="input-group position-relative">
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
                      <span className="input-icon-addon fs-16 text-gray-9">
                        <i className="isax isax-calendar-2" />
                      </span>
                    </div>
                  </div>
                  <div className="mb-0">
                    <label className="form-label">Status</label>
                    <div className="dropdown">
                      <Link
                        to="#"
                        className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                        data-bs-toggle="dropdown"
                        data-bs-auto-close="outside"
                        aria-expanded="true"
                      >
                        Select
                      </Link>
                      <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                        <ul>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="fa-solid fa-circle fs-6 text-success me-1" />
                              Active
                            </label>
                          </li>
                          <li>
                            <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                              <input
                                className="form-check-input m-0 me-2"
                                type="checkbox"
                              />
                              <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                              Inactive
                            </label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="offcanvas-footer">
                    <div className="row g-2">
                      <div className="col-6">
                        <Link to="#" className="btn btn-outline-white w-100">
                          Reset
                        </Link>
                      </div>
                      <div className="col-6">
                        <button
                          data-bs-dismiss="offcanvas"
                          className="btn btn-primary w-100"
                          id="filter-submit"
                        >
                          Submit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Filter */}
              {/* Start Add Modal  */}
              <div id="add_modal" className="modal fade">
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h4 className="modal-title">Add New Testimonial</h4>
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
                          <span className="text-gray-9 fw-bold mb-2 d-flex">
                            Image
                          </span>
                          <div className="d-flex align-items-center">
                            <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                              <i className="isax isax-image text-primary fs-24" />
                            </div>
                            <div className="d-inline-flex flex-column align-items-start">
                              <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                                <i className="isax isax-image me-1" />
                                Upload Image
                                <input
                                  type="file"
                                  className="form-control image-sign"
                                  multiple
                                />
                              </div>
                              <span className="text-gray-9">
                                JPG or PNG format, not exceeding 5MB.
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Customer<span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Date<span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Rating<span className="text-danger">*</span>
                              </label>
                              <select className="select">
                                <option>Select</option>
                                <option>5</option>
                                <option>4</option>
                                <option>3</option>
                                <option>2</option>
                                <option>1</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Status <span className="text-danger">*</span>
                              </label>
                              <select className="select">
                                <option>Select</option>
                                <option>Active</option>
                                <option>Inactive</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <div className="mb-0">
                              <label className="form-label">
                                Content<span className="text-danger">*</span>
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
                          Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              {/* End Add Modal  */}
              {/* End Edit Modal  */}
              <div id="edit_modal" className="modal fade">
                <div className="modal-dialog modal-dialog-centered">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h4 className="modal-title">Edit Testimonial</h4>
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
                          <span className="text-gray-9 fw-bold mb-2 d-flex">
                            Image
                          </span>
                          <div className="d-flex align-items-center">
                            <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                              <div className="position-relative d-flex align-items-center">
                                <ImageWithBasePath
                                  src="assets/img/products/product-05.jpg"
                                  className="avatar avatar-xl"
                                  alt=""
                                />
                                <Link
                                  to="#"
                                  className="rounded-trash trash-top d-flex align-items-center justify-content-center"
                                >
                                  <i className="isax isax-trash" />
                                </Link>
                              </div>
                            </div>
                            <div className="d-inline-flex flex-column align-items-start">
                              <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                                <i className="isax isax-image me-1" />
                                Upload Image
                                <input
                                  type="file"
                                  className="form-control image-sign"
                                  multiple
                                />
                              </div>
                              <span className="text-gray-9">
                                JPG or PNG format, not exceeding 5MB.
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Customer<span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Date<span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Rating<span className="text-danger">*</span>
                              </label>
                              <select className="select">
                                <option>Select</option>
                                <option>5</option>
                                <option>4</option>
                                <option>3</option>
                                <option>2</option>
                                <option>1</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Status <span className="text-danger">*</span>
                              </label>
                              <select className="select">
                                <option>Select</option>
                                <option>Active</option>
                                <option>Inactive</option>
                              </select>
                            </div>
                          </div>
                          <div className="col-md-12">
                            <div className="mb-0">
                              <label className="form-label">
                                Content<span className="text-danger">*</span>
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
                          Changes
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              {/* End Edit Modal  */}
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
                      <h6 className="mb-1">Delete Inventory</h6>
                      <p className="mb-3">
                        Are you sure, you want to delete Inventory?
                      </p>
                      <div className="d-flex justify-content-center">
                        <Link
                          to="#"
                          className="btn btn-outline-white me-3"
                          data-bs-dismiss="modal"
                        >
                          Cancel
                        </Link>
                        <Link
                          to={all_routes.testimonials}
                          className="btn btn-primary"
                        >
                          Yes, Delete
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* End Delete Modal  */}
            </div>
            {/* End Content */}
          </div>
        </div>
        {/* End Wrapper */}
      </div>
    </>
  );
};

export default Testimonials;
