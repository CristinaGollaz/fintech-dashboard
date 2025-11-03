import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { companiesPlan, Currencies, Language, planType } from "../../core/common/selectOption";
import { DatePicker } from "antd";
import PredefinedDatePicker from "../../core/common/datePicker";
type PasswordField = "password" | "passwordOne" ;

const CompaniesModal = () => {
    const [passwordVisibility, setPasswordVisibility] = useState({
        password: false,
        passwordOne: false,
      });
    
      const togglePasswordVisibility = (field: PasswordField) => {
        setPasswordVisibility((prevState) => ({
          ...prevState,
          [field]: !prevState[field],
        }));
      };

  return (
    <>
      {/* Filter */}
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
        </div>
        <div className="offcanvas-body pt-3">
          <form action="#">
            <div className="mb-3">
              <label className="form-label">Company</label>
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
                        />{" "}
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
                            src="assets/img/icons/company-01.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Trend Hive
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
                            src="assets/img/icons/company-02.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Quick Cart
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
                            src="assets/img/icons/company-03.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Tech Bazaar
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
                            src="assets/img/icons/company-04.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Harvest Basket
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
                            src="assets/img/icons/company-05.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Elite Mart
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
                            src="assets/img/icons/company-06.svg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Prime Mart
                      </label>
                    </li>
                  </ul>
                  <div className="row g-2">
                    <div className="col-6">
                      <Link
                        to="#"
                        className="btn btn-outline-white w-100"
                        id="close-filter"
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
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Plan</label>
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
                        />{" "}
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
                        />{" "}
                        Advanced (Monthly)
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Basic (Yearly)
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Enterprise (Monthly)
                      </label>
                    </li>
                  </ul>
                  <div className="row g-2">
                    <div className="col-6">
                      <Link
                        to="#"
                        className="btn btn-outline-white w-100"
                        id="close-filter1"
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
                  <ul className="mb-3">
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
          </form>
        </div>
      </div>
      {/* /Filter */}
      {/* Add Modal  */}
      <div id="add_companies" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Category</h4>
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
                  <span className="text-gray-9 fw-bold mb-2 d-flex">Image</span>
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
                        Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Email Address<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Account URL</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Phone Number<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Website<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <div className="position-relative" id="passwordInput">
                        <input
                          type={
                            passwordVisibility.password
                              ? "text"
                              : "password"
                          }
                          className="pass-inputs form-control form-control-lg"
                        />
                        <span className="text-gray-7 fs-14">
                            <i
                                className={`isax toggle-passwords ${passwordVisibility.password
                                ? "isax-eye"
                                : "isax-eye-slash"
                                }`}
                                onClick={() =>
                                togglePasswordVisibility("password")
                                }
                            ></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Confirm Password
                        <span className="text-danger ms-1">*</span>
                      </label>
                      <div className="position-relative">
                      <input
                          type={
                            passwordVisibility.passwordOne
                              ? "text"
                              : "password"
                          }
                          className="pass-inputs form-control form-control-lg"
                        />
                        <span className="text-gray-7 fs-14">
                            <i
                                className={`isax toggle-passwords ${passwordVisibility.passwordOne
                                ? "isax-eye"
                                : "isax-eye-slash"
                                }`}
                                onClick={() =>
                                togglePasswordVisibility("passwordOne")
                                }
                            ></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={companiesPlan}
                        defaultValue={companiesPlan[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan Type<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={planType}
                        defaultValue={planType[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Currencies<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Currencies}
                        defaultValue={Currencies[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Language<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Language}
                        defaultValue={Language[0]}
                      />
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
            </form>
          </div>
        </div>
      </div>
      {/* Add Modal  */}
      {/* Edit Modal  */}
      <div id="edit_companies" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Category</h4>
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
                  <span className="text-gray-9 fw-bold mb-2 d-flex">Image</span>
                  <div className="d-flex align-items-center">
                    <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                      <div className="position-relative d-flex align-items-center">
                        <ImageWithBasePath
                          src="assets/img/icons/shoes.jpg"
                          className="avatar avatar-xl "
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
                        Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Email Address<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Account URL</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Phone Number<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Website<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <div className="position-relative" id="passwordInput">
                      <input
                          type={
                            passwordVisibility.password
                              ? "text"
                              : "password"
                          }
                          className="pass-inputs form-control form-control-lg"
                        />
                        <span className="text-gray-7 fs-14">
                            <i
                                className={`isax toggle-passwords ${passwordVisibility.password
                                ? "isax-eye"
                                : "isax-eye-slash"
                                }`}
                                onClick={() =>
                                togglePasswordVisibility("password")
                                }
                            ></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Confirm Password
                        <span className="text-danger ms-1">*</span>
                      </label>
                      <div className="position-relative">
                      <input
                          type={
                            passwordVisibility.passwordOne
                              ? "text"
                              : "password"
                          }
                          className="pass-inputs form-control form-control-lg"
                        />
                        <span className="text-gray-7 fs-14">
                            <i
                                className={`isax toggle-passwords ${passwordVisibility.passwordOne
                                ? "isax-eye"
                                : "isax-eye-slash"
                                }`}
                                onClick={() =>
                                togglePasswordVisibility("passwordOne")
                                }
                            ></i>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Address</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={companiesPlan}
                        defaultValue={companiesPlan[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan Type<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={planType}
                        defaultValue={planType[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Currencies<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Currencies}
                        defaultValue={Currencies[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Language<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Language}
                        defaultValue={Language[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="d-flex align-items-center justify-content-between">
                      <label className="form-label">
                        Status<span className="text-danger ms-1">*</span>
                      </label>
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
            </form>
          </div>
        </div>
      </div>
      {/* Edit Modal  */}
      {/* View Companies */}
      <div className="modal fade" id="view_companies">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Upgrade Package</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            <div className="modal-body">
              <div className="bg-transparent-light rounded border mb-3 p-3 mx-1">
                <div className="row ">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <h6 className="fs-14 fw-semibold">
                        Current Plan Details
                      </h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-13">Company Name</span>
                      <h6 className="fs-14 fw-medium mb-0">Trend Hive</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-13">Plan Name</span>
                      <h6 className="fs-14 fw-medium mb-0">Advanced</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-13">Plan Type</span>
                      <h6 className="fs-14 fw-medium mb-0">Monthly</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="">
                      <span className="fs-13">Price</span>
                      <h6 className="fs-14 fw-medium mb-0">$200</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="">
                      <span className="fs-13">Register Date</span>
                      <h6 className="fs-14 fw-medium mb-0">03 Jan 2025</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="">
                      <span className="fs-13">Expiring On</span>
                      <h6 className="fs-14 fw-medium mb-0">03 Feb 2025</h6>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-1">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <h6 className="fs-14 fw-bold">Change Plan</h6>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan Name<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={companiesPlan}
                        defaultValue={companiesPlan[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Plan Type<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={planType}
                        defaultValue={planType[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Amount<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Payment Date </label>
                      <div className="input-group position-relative mb-3">
                        <DatePicker
                            format={{
                                format: "DD-MM-YYYY",
                                type: "mask",
                            }}
                            className="form-control datetimepicker rounded-end"
                            placeholder="dd/mm/yyyy"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Next Payment Date </label>
                      <div className="input-group position-relative mb-3">
                        <DatePicker
                            format={{
                                format: "DD-MM-YYYY",
                                type: "mask",
                            }}
                            className="form-control datetimepicker rounded-end"
                            placeholder="dd/mm/yyyy"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Expiring On </label>
                      <div className="input-group position-relative mb-3">
                        <DatePicker
                            format={{
                                format: "DD-MM-YYYY",
                                type: "mask",
                            }}
                            className="form-control datetimepicker rounded-end"
                            placeholder="dd/mm/yyyy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /View Companies */}
      {/* Companies Detail*/}
      <div className="modal fade" id="companies_details">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title d-flex align-items-center">
                Company Detail
              </h4>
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
              <div className="modal-body pb-0">
                <div className="border-bottom mb-3">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="mb-3">
                        <div className="p-3 mb-3 br-5 bg-transparent-light">
                          <div className="row">
                            <div className="col-md-12">
                              <div className="d-flex align-items-center file-name-icon justify-content-between">
                                <div className="d-flex align-items-center">
                                  <Link
                                    to="#"
                                    className="avatar avatar-xxl bg-white border rounded-2"
                                  >
                                    <ImageWithBasePath
                                      src="assets/img/icons/company-01.svg"
                                      className="img-fluid h-75"
                                      alt="img"
                                    />
                                  </Link>
                                  <div className="ms-2">
                                    <h6 className="fw-bold fs-14 mb-2">
                                      <Link to="#">Trend Hive</Link>
                                    </h6>
                                    <span>
                                      <i className="isax isax-location me-1" />
                                      4712 Cherry Ridge Drive Rochester, NY
                                      14620.
                                    </span>
                                  </div>
                                </div>
                                <div>
                                  <Link
                                    to="#"
                                    className="btn btn-outline-white d-flex align-items-center"
                                    data-bs-toggle="modal"
                                    data-bs-target="#add_companies"
                                  >
                                    <i className="isax isax-edit me-1" />
                                    Edit Profile
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="mb-3">
                        <h6 className="fs-14 fw-bold">Basic Info</h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <span className="fs-14">Email Address</span>
                        <h6 className="fs-14 fw-medium mb-0">
                          trendhive@example.com
                        </h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <span className="fs-14">Phone</span>
                        <h6 className="fs-14 fw-medium mb-0">Advanced</h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <span className="fs-14">Website</span>
                        <h6 className="fs-14 fw-medium mb-0">
                          www.example.com
                        </h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <span className="fs-14">Currency</span>
                        <h6 className="fs-14 fw-medium mb-0">
                          United Stated Dollar (USD)
                        </h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <span className="fs-14">Language</span>
                        <h6 className="fs-14 fw-medium mb-0">English</h6>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <p className="fs-14 mb-0">Status</p>
                        <span className="badge badge-soft-success d-inline-flex align-items-center">
                          Active
                          <i className="isax isax-tick-circle ms-1" />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <h6 className="fs-14 fw-bold">Plan Details</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-14">Plan Name</span>
                      <h6 className="fs-14 fw-medium mb-0">Advanced</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-14">Plan Type</span>
                      <h6 className="fs-14 fw-medium mb-0">Monthly</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-14">Price</span>
                      <h6 className="fs-14 fw-medium mb-0">$200</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-14">Register Date</span>
                      <h6 className="fs-14 fw-medium mb-0">03 Jan 2025</h6>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <span className="fs-14">Expiring On</span>
                      <h6 className="fs-14 fw-medium mb-0">03 Feb 2025</h6>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* /Companies Details */}
      {/* Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Company</h6>
              <p className="mb-4">Are you sure, you want to delete company?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.companies} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Delete Modal  */}
    </>
  );
};

export default CompaniesModal;
