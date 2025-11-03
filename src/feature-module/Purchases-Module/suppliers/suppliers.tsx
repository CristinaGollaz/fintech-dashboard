import { useState } from "react";
import Datatable from "../../../core/common/dataTable";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { supplierListData } from "../../../core/json/suppliersListData";
import { all_routes } from "../../router/all_routes";
import PredefinedDatePicker from "../../../core/common/datePicker";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/bootstrap.css";
import { DatePicker, Slider } from "antd";

const Suppliers = () => {
  const data = supplierListData;
  const columns = [
    {
      title: "Supplier",
      dataIndex: "Supplier",
      render: (text: string, render: any) => (
        <div className="d-flex align-items-center">
          <Link
            to="#"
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
              <Link to="#">{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Supplier.length - b.Supplier.length,
    },
    {
      title: "Phone",
      dataIndex: "Phone",
      sorter: (a: any, b: any) => a.Phone.length - b.Phone.length,
    },
    {
      title: "Created On",
      dataIndex: "Created_On",
      sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
    },
    {
      title: "Balance",
      dataIndex: "Balance",
      render: (text: string) => <div className="text-dark">{text}</div>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Currency",
      dataIndex: "Currency",
      sorter: (a: any, b: any) => a.Currency.length - b.Currency.length,
    },
    {
      title: "",
      dataIndex: "Status",
      render: () => (
        <div className="d-flex">
          <Link
            to="#"
            className="btn btn-outline-white btn-sm justify-content-center d-flex align-items-center"
            data-bs-toggle="modal"
            data-bs-target="#ledger_modal"
          >
            <i className="isax isax-document-text-1 me-1" />
            Ledger
          </Link>
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
          <>
            <Link to="#" data-bs-toggle="dropdown">
              <i className="isax isax-more" />
            </Link>
            <ul className="dropdown-menu">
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
          </>
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  const [phone, setPhone] = useState("");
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
          {/* Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Supplier</h6>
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
                  New Supplier
                </Link>
              </div>
            </div>
          </div>
          {/* /Breadcrumb */}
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
                <div className="dropdown me-2">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                  >
                    <i className="isax isax-sort me-1" />
                    Sort By :<span className="fw-normal ms-1">Latest</span>
                  </Link>
                  <ul className="dropdown-menu dropdown-menu-end">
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
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                  >
                    <i className="isax isax-grid-3 me-1" />
                    Column
                  </Link>
                  <ul className="dropdown-menu dropdown-menu">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Vendor</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Phone</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Created On</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Balance</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Status</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Filter Info */}
            <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
              <h6 className="fs-13 fw-semibold">Filters</h6>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
                </span>
                Suppliers Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  5
                </span>
                $10,000 - $25,500
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <Link
                to="#"
                className="link-danger fw-medium text-decoration-underline ms-md-1"
              >
                Clear All
              </Link>
            </div>
            {/* /Filter Info */}
          </div>
          {/* Table Search End */}
          {/* Table List Start */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* Table List End */}
        </div>
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4 border-top">
          <p className="text-dark mb-0">
            © 2025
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
              className="btn-close custom-btn-close"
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
              <label className="form-label">Supplier</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light d-flex align-items-center"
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
                            src="assets/img/profiles/avatar-17.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Emma Rose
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
                            src="assets/img/profiles/avatar-05.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Ethan James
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
                        Olivia Grace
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
                        Liam Michael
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
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
              </div>
            </div>
            <div className="mb-0">
              <label className="form-label">Account Type</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light d-flex align-items-center"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="filter-range">
                    <Slider range  min={0} max={1000} defaultValue={[200, 800]}  />
                    <p>
                      Range :
                      <span className="text-gray-9">Range : $200 - $5695</span>
                    </p>
                  </div>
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
      {/* End Filter */}
      {/* Add Modal Start */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New Supplier</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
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
                          <span className="text-gray-9 fs-12">
                            JPG or PNG format, not exceeding 5MB.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Phone Number</label>
                      <PhoneInput
                        country={"us"} // Default to India (+91)
                        value={phone}
                        onChange={setPhone}
                        enableSearch={true}
                        inputProps={{
                          name: "phone",
                          required: true,
                          autoFocus: true,
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-0">
                      <label className="form-label">Balance</label>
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
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Add Modal End */}
      {/* Edit Modal Start */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Supplier</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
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
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                          <div className="position-relative d-flex align-items-center">
                            <ImageWithBasePath
                              src="assets/img/profiles/avatar-05.jpg"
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
                          <span className="text-gray-9 fs-12">
                            JPG or PNG format, not exceeding 5MB.
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Name</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Ethan James"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="johnson@example.com"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Phone Number</label>
                      <PhoneInput
                        country={"us"} // Default to India (+91)
                        value={phone}
                        onChange={setPhone}
                        enableSearch={true}
                        inputProps={{
                          name: "phone",
                          required: true,
                          autoFocus: true,
                        }}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-0">
                      <label className="form-label">Balance</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="$450"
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
                <button type="button" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Edit Modal End */}
      {/* Delete Modal Start */}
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
              <h6 className="mb-1">Delete Supplier</h6>
              <p className="mb-3">Are you sure, you want to delete supplier?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.suppliers} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal End */}
      {/* supplier Modal Start */}
      <div id="ledger_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-xl">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Supplier Ledger</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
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
                      <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center gap-2">
                          <Link
                            to="#"
                            className="btn btn-outline-white btn-sm d-flex align-items-center fw-semibold"
                          >
                            <i className="isax isax-export-1 me-1" />
                            Print
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-outline-white btn-sm d-flex align-items-center fw-semibold"
                          >
                            <i className="isax isax-export-1 me-1" />
                            Download
                          </Link>
                        </div>
                        <div>
                          <Link
                            to="#"
                            className="btn btn-primary btn-sm d-flex align-items-center fw-semibold"
                            data-bs-toggle="modal"
                            data-bs-target="#add_ledger"
                          >
                            <i className="isax isax-add-circle5 me-1" />
                            Create Ledger
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <div className="supplier-details d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-lg border border-dashed bg-light me-3 flex-shrink-0">
                            <ImageWithBasePath
                              src="assets/img/profiles/avatar-16.jpg"
                              alt="image"
                              className="rounded-circle"
                            />
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <h6 className="fw-medium fs-14">Mitchel Johnson</h6>
                            <p>johnson@example.com</p>
                          </div>
                        </div>
                        <div>
                          <div className="p-1 bg-white rounded d-flex align-items-center fw-semibold text-gray-9">
                            <i className="isax isax-refresh-circle5 text-info me-1" />
                            Closing Balance : $400
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2 justify-content-end mb-3">
                        <span className="badge badge-sm bg-soft-success d-inline-flex">
                          Credit
                        </span>
                        <span className="badge badge-sm badge-soft-danger d-inline-flex">
                          Debit
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Table List */}
                <div className="table-responsive border border-bottom-0">
                  <table className="table">
                    <thead className="thead-light">
                      <tr>
                        <th>ID</th>
                        <th>Reference</th>
                        <th>Date</th>
                        <th>Payment Mode</th>
                        <th>Amount</th>
                        <th>Closing Balance</th>
                        <th className="no-sort" />
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYOUT -1</h6>
                        </td>
                        <td>#987654</td>
                        <td>22 Feb 2025</td>
                        <td>Cash</td>
                        <td>
                          <span className="text-danger">$10,000</span>
                        </td>
                        <td>$5,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYOUT -2</h6>
                        </td>
                        <td>#654829</td>
                        <td>07 Feb 2025</td>
                        <td>Cheque</td>
                        <td>
                          <span className="text-danger">$25,750</span>
                        </td>
                        <td>$10,750</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYIN -1</h6>
                        </td>
                        <td>#910274</td>
                        <td>30 Jan 2025</td>
                        <td>Bank Transfer</td>
                        <td>
                          <span className="text-success">$50,125</span>
                        </td>
                        <td>$20,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYIN -2</h6>
                        </td>
                        <td>#837419</td>
                        <td>17 Jan 2025</td>
                        <td>Paypal</td>
                        <td>
                          <span className="text-success">$75,900</span>
                        </td>
                        <td>$50,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYOUT -3</h6>
                        </td>
                        <td>#983928</td>
                        <td>09 Dec 2024</td>
                        <td>Stripe</td>
                        <td>
                          <span className="text-danger">$1,20,500</span>
                        </td>
                        <td>$60,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYOUT -4</h6>
                        </td>
                        <td>#989479</td>
                        <td>02 Dec 2024</td>
                        <td>Cash</td>
                        <td>
                          <span className="text-success">$2,50,000</span>
                        </td>
                        <td>$1,25,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYIN -3</h6>
                        </td>
                        <td>#989479</td>
                        <td>15 Nov 2024</td>
                        <td>Cheque</td>
                        <td>
                          <span className="text-danger">$5,00,750</span>
                        </td>
                        <td>$5,00,000</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYIN -4</h6>
                        </td>
                        <td>#994286</td>
                        <td>30 Nov 2024</td>
                        <td>Bank Transfer</td>
                        <td>
                          <span className="text-success">$7,50,300</span>
                        </td>
                        <td>$2,50,500</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <h6 className="fw-medium fs-14">PAYOUT -5</h6>
                        </td>
                        <td>#755815</td>
                        <td>12 Oct 2024</td>
                        <td>Paypal</td>
                        <td>
                          <span className="text-danger">$9,99,999</span>
                        </td>
                        <td>$2,50,500</td>
                        <td className="action-item">
                          <Link to="#" data-bs-toggle="dropdown">
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu">
                            <li>
                              <Link
                                to="#"
                                className="dropdown-item d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#view_modal"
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
                                data-bs-target="#edit_ledger"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                          </ul>
                        </td>
                      </tr>
                      <tr>
                        <td colSpan={4} className="bg-light">
                          <h6 className="fw-medium fs-14">
                            Closing Balance as on 22 Feb 2025
                          </h6>
                        </td>
                        <td className="bg-light">
                          <h6 className="fw-medium fs-14">$5,00,750</h6>
                        </td>
                        <td className="bg-light">
                          <h6 className="fw-medium fs-14">$2,50,000</h6>
                        </td>
                        <td className="bg-light" />
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* /Table List */}
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* supplier Modal End */}
      {/* Add Ledger Modal Start */}
      <div id="add_ledger" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New Ledger</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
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
                      <label className="form-label">Amount</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Date</label>
                      <div className="input-group position-relative mb-3">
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
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Reference</label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div>
                      <label className="form-label">Mode</label>
                      <div className="d-flex align-items-center gap-2">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="flexRadioDefault"
                            id="flexRadioDefault1"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioDefault1"
                          >
                            Credit
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="flexRadioDefault"
                            id="flexRadioDefault2"
                            defaultChecked
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioDefault2"
                          >
                            Debit
                          </label>
                        </div>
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
                <button type="button" className="btn btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Add Ledger Modal End */}
      {/* Edit Ledger Modal Start */}
      <div id="edit_ledger" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Ledger</h4>
              <button
                type="button"
                className="btn-close custom-btn-close"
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
                      <label className="form-label">Amount</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="$450"
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Date</label>
                      <div className="input-group position-relative mb-3">
                        <input
                          type="text"
                          className="form-control datetimepicker rounded-end"
                          placeholder="25 Mar 2025"
                        />
                        <span className="input-icon-addon fs-16 text-gray-9">
                          <i className="isax isax-calendar-2" />
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Reference</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="#987654"
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div>
                      <label className="form-label">Mode</label>
                      <div className="d-flex align-items-center gap-2">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="flexRadioDefault"
                            id="flexRadioDefault3"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioDefault3"
                          >
                            Credit
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="flexRadioDefault"
                            id="flexRadioDefault4"
                            defaultChecked
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexRadioDefault4"
                          >
                            Debit
                          </label>
                        </div>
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
      {/* Edit Ledger Modal End */}
    </>
  );
};

export default Suppliers;
