import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import InvoicesAll from "./invoicesAll";
import InvoicesPaid from "./invoicesPaid";
import InvoiceOverdue from "./invoiceOverdue";
import InvoiceUpcoming from "./invoiceUpcoming";
import InvoiceCancelled from "./invoiceCancelled";
import InvoicePartially from "./invoicePartially";
import InvoiceUnpaid from "./invoiceUnpaid";
import InvoiceRefunded from "./invoiceRefunded";
import InvoiceDraft from "./invoiceDraft";
import { all_routes } from "../router/all_routes";
import SearchInput from "../../core/common/dataTable/dataTableSearch";

const InvoicesList = () => {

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
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Invoices</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="avatar-list-stacked me-1">
                <span className="avatar avatar-rounded avatar-sm">
                  <ImageWithBasePath src="assets/img/profiles/avatar-05.jpg" alt="img" />
                </span>
                <span className="avatar avatar-rounded avatar-sm">
                  <ImageWithBasePath src="assets/img/profiles/avatar-12.jpg" alt="img" />
                </span>
                <span className="avatar avatar-rounded avatar-sm">
                  <ImageWithBasePath src="assets/img/profiles/avatar-06.jpg" alt="img" />
                </span>
                <span className="avatar avatar-rounded avatar-sm">
                  <ImageWithBasePath src="assets/img/profiles/avatar-18.jpg" alt="img" />
                </span>
                <span className="avatar avatar-rounded avatar-sm">
                  <ImageWithBasePath src="assets/img/profiles/avatar-16.jpg" alt="img" />
                </span>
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
                  New Invoice
                </Link>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}
          {/* start row */}
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Total Invoices</p>
                      <h6 className="fs-16 fw-semibold">$25,000</h6>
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
                    </span>{" "}
                    from last month
                  </p>
                  <span className="position-absolute end-0 bottom-0">
                    <ImageWithBasePath src="assets/img/bg/card-overlay-01.svg" alt="" />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Paid Invoices</p>
                      <h6 className="fs-16 fw-semibold">$18,500</h6>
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
                    <ImageWithBasePath src="assets/img/bg/card-overlay-02.svg" alt="" />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Pending Invoices</p>
                      <h6 className="fs-16 fw-semibold">$6,500</h6>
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
                    <ImageWithBasePath src="assets/img/bg/card-overlay-03.svg" alt="" />
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom">
                    <div>
                      <p className="mb-1">Overdue Invoices</p>
                      <h6 className="fs-16 fw-semibold">$2,000</h6>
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
                    <ImageWithBasePath src="assets/img/bg/card-overlay-04.svg" alt="" />
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* end row */}
          <ul className="nav nav-tabs nav-bordered mb-3">
            <li className="nav-item">
              <Link
                className="nav-link active"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab1"
              >
                All
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab2"
              >
                Paid
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab3"
              >
                Overdue
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab4"
              >
                Upcoming
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab5"
              >
                Cancelled
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab6"
              >
                Partially Paid
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab7"
              >
                Unpaid
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab8"
              >
                Refunded
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link"
                to="#"
                data-bs-toggle="tab"
                data-bs-target="#tab9"
              >
                Draft
              </Link>
            </li>
          </ul>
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
                        <span>Customer</span>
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
                        <span>Created On</span>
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
                          defaultChecked
                        />
                        <span>Paid</span>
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
                        <span>Status</span>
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
                        <span>Due Date</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* /Table Search End */}
          {/* Table List Start */}
          <div className="tab-content">
            <div className="tab-pane active show" id="tab1">
              <InvoicesAll />
            </div>
            <div className="tab-pane" id="tab2">
                <InvoicesPaid />
            </div>
            <div className="tab-pane" id="tab3">
              <InvoiceOverdue />
            </div>
            <div className="tab-pane" id="tab4">
              <InvoiceUpcoming />
            </div>
            <div className="tab-pane" id="tab5">
              <InvoiceCancelled />
            </div>
            <div className="tab-pane" id="tab6">
              <InvoicePartially />
            </div>
            <div className="tab-pane" id="tab7">
              <InvoiceUnpaid />
            </div>
            <div className="tab-pane" id="tab8">
              <InvoiceRefunded />
            </div>
            <div className="tab-pane" id="tab9">
              <InvoiceDraft />
            </div>
          </div>
          {/* /Table List End */}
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

export default InvoicesList;
