import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import Datatable from "../../../core/common/dataTable";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { supplierPaymentListData } from "../../../core/json/suppliersPaymentListData";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { invoice, paymentMode, suppliers } from "../../../core/common/selectOption";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { DatePicker, Slider } from "antd";
import { all_routes } from "../../router/all_routes";

const SupplierPayment = () => {
  const data = supplierPaymentListData;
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
      title: "Payment ID",
      dataIndex: "Payment_ID",
      render: (text: string) => (
        <Link to="#" className="link-default">
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.Payment_ID.length - b.Payment_ID.length,
    },
    {
      title: "Paid Date",
      dataIndex: "Paid_Date",
      sorter: (a: any, b: any) => a.Paid_Date.length - b.Paid_Date.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <div className="text-dark">{text}</div>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Payment Method",
      dataIndex: "Payment_method",
      render: (text: string) => <div className="text-dark">{text}</div>,
      sorter: (a: any, b: any) =>
        a.Payment_method.length - b.Payment_method.length,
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
                  data-bs-target="#edit_payment"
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
          {/* Breadcrumb Start*/}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Supplier Payments</h6>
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
                  data-bs-target="#add_payment"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New payment
                </Link>
              </div>
            </div>
          </div>
          {/* Breadcrumb End */}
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
                  <ul className="dropdown-menu  dropdown-menu">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Suppliers</span>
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
                        <span>Payment ID</span>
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
                        <span>Paid Date</span>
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
                        <span>Amount</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Payment Mode</span>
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
                  1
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
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4">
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
        </div>
        <div className="offcanvas-body pt-3">
          <form action="#">
            <div className="mb-3">
              <label className="form-label">Suppliers</label>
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
              <label className="form-label">Amount</label>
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
                  <div className="filter-range">
                    <Slider range  min={0} max={1000} defaultValue={[200, 800]}  />
                    <p>
                      Range : <span className="text-gray-9">$200 - $5695</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Payment Mode</label>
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
                        Cash
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cheque
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Bank Transfer
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Paypal
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Stripe
                      </label>
                    </li>
                  </ul>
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
      {/* Add Customer Modal Start */}
      <div id="add_payment" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New Payment</h4>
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
              <div className="">
                <form>
                  <div className="row gx-3">
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment ID<span className="text-danger ms-1">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Supplier<span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={suppliers}
                        className="select"
                        defaultValue={suppliers[0]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Invoice<span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={invoice}
                        className="select"
                        defaultValue={invoice[0]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Reference Number
                          <span className="text-danger ms1">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment Date
                          <span className="text-danger ms-1">*</span>
                        </label>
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
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment Mode
                          <span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={paymentMode}
                        className="select"
                        defaultValue={paymentMode[0]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Paid Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="$5200"
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Due Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="$10000"
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label className="form-label">Notes</label>
                        <textarea
                          className="form-control"
                          rows={3}
                          defaultValue={""}
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3 pb-3 border-bottom">
                        <label className="form-label">Attachment</label>
                        <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column">
                          <span className="upload-img d-block mb-2">
                            <i className="isax isax-folder-open text-primary" />
                          </span>
                          <p className="mb-0 text-gray-9">
                            Drop your files here or{" "}
                            <Link
                              to="#"
                              className="text-primary text-decoration-underline"
                            >
                              Browse
                            </Link>
                          </p>
                          <input type="file" accept="video/image" />
                          <p>Maximum size : 50 MB</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between">
                    <button type="button" className="btn btn-outline-white">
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
        </div>
      </div>
      {/* Add Customer Modal End */}
      {/* Edit Customer Modal Start */}
      <div id="edit_payment" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Payment</h4>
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
              <div className="">
                <form>
                  <div className="row gx-3">
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment ID<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="PAY00025"
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Supplier<span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={suppliers}
                        className="select"
                        defaultValue={suppliers[1]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Invoice<span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={invoice}
                        className="select"
                        defaultValue={invoice[1]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Reference Number
                          <span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="REF17420"
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment Date
                          <span className="text-danger ms-1">*</span>
                        </label>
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
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Payment Mode
                          <span className="text-danger ms-1">*</span>
                        </label>
                        <CommonSelect
                        options={paymentMode}
                        className="select"
                        defaultValue={paymentMode[1]}
                      />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="$4800"
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Paid Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="$5200"
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                      <div className="mb-3">
                        <label className="form-label">
                          Due Amount<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          defaultValue="$10000"
                          readOnly
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3">
                        <label className="form-label">Notes</label>
                        <textarea
                          className="form-control"
                          rows={3}
                          defaultValue={"Payment for raw materials"}
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="mb-3 pb-3">
                        <label className="form-label">Attachment</label>
                        <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column">
                          <span className="upload-img d-block mb-2">
                            <i className="isax isax-folder-open text-primary" />
                          </span>
                          <p className="mb-0 text-gray-9">
                            Drop your files here or{" "}
                            <Link
                              to="#"
                              className="text-primary text-decoration-underline"
                            >
                              Browse
                            </Link>
                          </p>
                          <input type="file" accept="video/image" />
                          <p>Maximum size : 50 MB</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="p-3 mb-3 border rounded-2">
                        <div className="d-flex align-items-center justify-content-between">
                          <div className="d-flex align-items-center">
                            <ImageWithBasePath
                              src="assets/img/icons/document-icon.svg"
                              alt="document-icon"
                            />
                            <div className="ms-2">
                              <p className="text-dark fw-medium mb-0">
                                Attachment
                              </p>
                              <p>15.45 KB</p>
                            </div>
                          </div>
                          <Link
                            to="#"
                            className="btn btn-sm bg-light text-dark rounded-circle"
                          >
                            <i className="isax isax-trash" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between border-top pt-3">
                    <button type="button" className="btn btn-outline-white">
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
        </div>
      </div>
      {/* Edit Customer Modal End */}
      {/* Delete Modal Satrt */}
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
              <h6 className="mb-1">Delete Payment</h6>
              <p className="mb-3">Are you sure, you want to delete Payment?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.payments} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal End */}
    </>
  );
};

export default SupplierPayment;
