
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import PredefinedDatePicker from "../../core/common/datePicker";
import { all_routes } from "../router/all_routes";
import { Slider } from "antd";

const CreditNotesModal = () => {
  return (
    <>
      <>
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
                <label className="form-label">Customers</label>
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
                        Range :{" "}
                        <span className="text-gray-9">$200 - $5695</span>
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
                    <ul className="mb-0">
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
                          Check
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
                    <ul className="mb-0">
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="fa-solid fa-circle fs-6 text-success me-1" />
                          Paid
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="fa-solid fa-circle fs-6 text-warning me-1" />
                          Pending
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                          <input
                            className="form-check-input m-0 me-2"
                            type="checkbox"
                          />
                          <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                          Cancelled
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
        {/* End Filter */}
        {/* Start view notes */}
        <div className="modal fade" id="view_notes">
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content">
              <div className="modal-body">
                <div className="d-flex mb-3 pb-3 align-items-center justify-content-between border-bottom">
                  <h5 className="mb-0">Preview</h5>
                  <button
                    type="button"
                    className="text-danger bg-transparent border-0 outline-0 p-0 lh-sm"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    <i className="isax isax-close-circle5 fs-16" />
                  </button>
                </div>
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
                      <ImageWithBasePath src="assets/img/bg/card-bg.png" alt="" />
                    </div>
                    <div className="d-flex align-items-center justify-content-between border-bottom flex-wrap mb-3 pb-2 position-relative z-1">
                      <div className="mb-3">
                        <h4 className="mb-1">Credit Notes</h4>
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
                              alt=""
                              width={48}
                              height={48}
                            />
                          </span>
                        </div>
                      </div>
                      <div className="mb-3">
                        <ImageWithBasePath src="assets/img/invoice-logo.svg" alt="" />
                      </div>
                    </div>
                    <div className="row gy-3 position-relative z-1">
                      <div className="col-lg-4">
                        <div>
                          <h6 className="mb-2 fs-16 fw-semibold">
                            Credit Notes Details Details
                          </h6>
                          <div>
                            <p className="mb-1">
                              Credit Note Id :{" "}
                              <span className="text-dark">9876543</span>
                            </p>
                            <p className="mb-1">
                              Credit Note Date :{" "}
                              <span className="text-dark">25 Jan 2025</span>
                            </p>
                            <p className="mb-1">
                              Due Date :{" "}
                              <span className="text-dark">31 Jan 2025</span>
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
                          <h6 className="mb-2 fs-16 fw-semibold">Billing To</h6>
                          <div className="bg-white rounded p-3">
                            <div className="d-flex align-items-center mb-1">
                              <div className="me-2">
                                <span>
                                  <ImageWithBasePath
                                    src="assets/img/icons/timesquare-icon.svg"
                                    alt="image"
                                    className="img-fluid rounded"
                                  />
                                </span>
                              </div>
                              <h6 className="fs-14 fw-semibold">
                                Timesquare Tech
                              </h6>
                            </div>
                            <p className="mb-1">
                              299 Star Trek Drive, Florida, 3240, USA
                            </p>
                            <p className="mb-1">Phone : +1 54664 75945</p>
                            <p className="mb-1">Email : info@example.com</p>
                            <p className="mb-0">GST : 243E45767889</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mb-3">
                    <h6 className="mb-3">Product / Service Items</h6>
                    <div className="table-responsive rounded border-bottom-0 border">
                      <table className="table mb-0">
                        <thead className="table-dark">
                          <tr>
                            <th>#</th>
                            <th>Product/Service</th>
                            <th>Quantity</th>
                            <th>Unit</th>
                            <th>Rate</th>
                            <th>Discount</th>
                            <th>Tax (%)</th>
                            <th>Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>1</td>
                            <td className="text-dark">T-Shirt</td>
                            <td>2</td>
                            <td>Pcs</td>
                            <td>$200.00</td>
                            <td>10%</td>
                            <td>$36.00</td>
                            <td>$396.00</td>
                          </tr>
                          <tr>
                            <td>2</td>
                            <td className="text-dark">Office Chair</td>
                            <td>1</td>
                            <td>Pcs</td>
                            <td>$350.00</td>
                            <td>5%</td>
                            <td>$33.25</td>
                            <td>$365.75</td>
                          </tr>
                          <tr>
                            <td>3</td>
                            <td className="text-dark">LED Monitor</td>
                            <td>1</td>
                            <td>Pcs</td>
                            <td>$399.00</td>
                            <td>2%</td>
                            <td>$39.10</td>
                            <td>$398.90</td>
                          </tr>
                          <tr>
                            <td>4</td>
                            <td className="text-dark">Smartphone</td>
                            <td>4</td>
                            <td>Pcs</td>
                            <td>$100.00</td>
                            <td>10%</td>
                            <td>$36.00</td>
                            <td>$396.00</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="border-bottom mb-3">
                    <div className="row">
                      <div className="col-xl-8 col-lg-6">
                        <div className="d-flex align-items-center flex-wrap row-gap-3 mb-3">
                          <div className="me-3">
                            <p className="mb-2">Scan to the pay</p>
                            <span>
                              <ImageWithBasePath src="assets/img/icons/qr.png" alt="" />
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
                                <span className="text-dark">782459739212</span>
                              </p>
                              <p className="mb-1">
                                IFSC Code :{" "}
                                <span className="text-dark">ABC0001345</span>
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
                      <div className="col-xl-4 col-lg-6">
                        <div className="mb-3">
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 fw-semibold">Amount</h6>
                            <h6 className="fs-14 fw-semibold">$1,793.12</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 fw-semibold">CGST (9%)</h6>
                            <h6 className="fs-14 fw-semibold">$18</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between mb-3">
                            <h6 className="fs-14 fw-semibold">SGST (9%)</h6>
                            <h6 className="fs-14 fw-semibold">$18</h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                            <h6 className="fs-14 fw-semibold">Discount</h6>
                            <h6 className="fs-14 fw-semibold text-danger">
                              $18
                            </h6>
                          </div>
                          <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                            <h6>Total (USD)</h6>
                            <h6>$596</h6>
                          </div>
                          <div>
                            <h6 className="fs-14 fw-semibold mb-1">
                              Total In Words
                            </h6>
                            <p>Five Hundred &amp; Ninety Six Dollars</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-7">
                      <div className="mb-3">
                        <div className="mb-3">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Terms and Conditions
                          </h6>
                          <p>
                            The Payment must be returned in the same condition.
                          </p>
                        </div>
                        <div>
                          <h6 className="fs-14 fw-semibold mb-1">Notes</h6>
                          <p>
                            All charges are final and include applicable taxes,
                            fees, and additional costs
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-5">
                      <div className="text-lg-end mb-3">
                        <span>
                          <ImageWithBasePath src="assets/img/icons/sign.png" alt="" />
                        </span>
                        <h6 className="fs-14 fw-semibold mb-1">Ted M. Davis</h6>
                        <p>Manager</p>
                      </div>
                    </div>
                  </div>
                  <div className="bg-light d-flex align-items-center justify-content-between p-4 rounded card-bg flex-wrap gap-2">
                    <div>
                      <h6 className="fs-14 fw-semibold mb-1">
                        Dreams Technologies Pvt Ltd.,
                      </h6>
                      <p>
                        15 Hodges Mews, High Wycombe HP12 3JL, United Kingdom
                      </p>
                    </div>
                    <div>
                      <ImageWithBasePath src="assets/img/invoice-logo.svg" alt="" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End view notes */}
        {/* Start Delete Modal  */}
        <div className="modal fade" id="delete_modal">
          <div className="modal-dialog modal-dialog-centered modal-sm">
            <div className="modal-content">
              <div className="modal-body text-center">
                <div className="mb-3">
                  <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
                </div>
                <h6 className="mb-1">Delete Customer</h6>
                <p className="mb-3">
                  Are you sure, you want to delete customer?
                </p>
                <div className="d-flex justify-content-center">
                  <Link
                    to="#"
                    className="btn btn-outline-white me-3"
                    data-bs-dismiss="modal"
                  >
                    Cancel
                  </Link>
                  <Link to={all_routes.invoice} className="btn btn-primary">
                    Yes, Delete
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* End Delete Modal  */}
      </>
    </>
  );
};

export default CreditNotesModal;
