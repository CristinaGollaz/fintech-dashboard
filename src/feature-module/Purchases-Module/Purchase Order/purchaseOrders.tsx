import { Link } from "react-router";
import { purchasesOrdersData } from "../../../core/json/purchasesOrdersData";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";
import PredefinedDatePicker from "../../../core/common/datePicker";
import Datatable from "../../../core/common/dataTable/index";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { useState } from "react";
import { Slider } from "antd";

const PurchaseOrders = () => {
  const data = purchasesOrdersData;
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      render: (text: string) => (
        <Link to="#" className="link-default">
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.ID.length - b.ID.length,
    },
    {
      title: "Date",
      dataIndex: "Date",
      sorter: (a: any, b: any) => a.Date.length - b.Date.length,
    },
    {
      title: "Vendor",
      dataIndex: "Vendor",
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
      sorter: (a: any, b: any) => a.Vendor.length - b.Vendor.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <div className="text-dark">{text}</div>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <div className="text-dark">{text}</div>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <div className="d-flex align-items-center">
          <span
            className={`badge ${
              text === "Paid"
                ? "badge-soft-success"
                : text === "Pending"
                ? "badge-soft-warning"
                : "badge-soft-danger"
            }  badge-sm d-inline-flex align-items-center`}
          >
            {text}{" "}
            <i
              className={`isax ${
                text === "Paid"
                  ? "isax-tick-circle4"
                  : text === "Pending"
                  ? "isax-timer"
                  : "isax-close-circle"
              }  ms-1`}
            />
          </span>
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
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
                to={all_routes.editPurchase}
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
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content content-two">
          {/* Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Purchase Order</h6>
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
                  to={all_routes.addPurchaseOrders}
                  className="btn btn-primary d-flex align-items-center"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Purchase Order
                </Link>
              </div>
            </div>
          </div>
          {/* /Breadcrumb */}

          <>
            {/* Table Search */}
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
                          <span>ID</span>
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
                          <span>Date</span>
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
                  Vendors Selected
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
            {/* /Table Search */}
          </>

          {/* Table List */}

          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />

          {/* /Table List */}
        </div>
        {/* End Container */}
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
              <label className="form-label">Vendor</label>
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
                        Michael Johnson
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
                            src="assets/img/profiles/avatar-30.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Olivia Harris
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
                            src="assets/img/profiles/avatar-16.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        David Anderson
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
                        Cah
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
                        Paypal
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Bank Trnsfer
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
              <label className="form-label">Amount</label>
              <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                <div className="filter-range">
                  <Slider range  min={0} max={1000} defaultValue={[200, 800]}  />
                  <p>
                    Range :{" "}
                    <span className="text-gray-9">Range : $200 - $5695</span>
                  </p>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label htmlFor="dateRangePicker" className="form-label">
                Date Range
              </label>
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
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
                        Paid
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Pending
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cancelled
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
              <h6 className="mb-1">Delete Purchase Order</h6>
              <p className="mb-3">
                Are you sure, you want to delete purchase order?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.purchases} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
            {/* End modal body*/}
          </div>
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default PurchaseOrders;
