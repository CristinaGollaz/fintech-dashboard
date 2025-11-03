
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import CommonSelect from "../../core/common/common-select/commonSelect";
import {
  Account,
  Billed,
  currencyIcon,
  custName,
  Item,
  Payments,
  Timesquare,
} from "../../core/common/selectOption";
import { DatePicker } from "antd";
import { all_routes } from "../router/all_routes";

const AddCreditNotes = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-xxl-10 col-lg-11 mx-auto">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6>
                    <Link to={all_routes.creditNotes}>
                      <i className="isax isax-arrow-left me-2" />
                      Credit Notes
                    </Link>
                  </h6>
                  <Link
                    to="#"
                    className="btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="modal"
                    data-bs-target="#view_notes"
                  >
                    <i className="isax isax-eye me-1" />
                    Preview
                  </Link>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h6 className="mb-3">Credit Note Details</h6>
                    <form>
                      <div className="border-bottom mb-3 pb-1">
                        {/* start row */}
                        <div className="row justify-content-between">
                          <div className="col-xl-5 col-lg-7">
                            <div className="row gx-3">
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Credit Note Id
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="9876543"
                                    readOnly
                                  />
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Reference Number
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={1254569}
                                  />
                                </div>
                              </div>
                              <div className="col-lg-12">
                                <label className="form-label">
                                  Credit Note Date
                                </label>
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
                              <div className="col-md-12">
                                <div className="mb-3">
                                  <Link
                                    to="#"
                                    className="d-inline-flex align-items-center"
                                  >
                                    <i className="isax isax-add-circle5 text-primary me-1" />
                                    Add Due Date
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-xl-5 col-lg-5">
                            {/* start row */}
                            <div className="row">
                              <div className="col-lg-12">
                                <div className="border border-dashed bg-light rounded text-center p-3 mb-3">
                                  <ImageWithBasePath
                                    src="assets/img/invoice-logo.svg"
                                    alt=""
                                  />
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-lg-12">
                                <div className="row gx-3">
                                  <div className="col-md-6">
                                    <div className="mb-3">
                                      <CommonSelect
                                        options={Payments}
                                        className="select"
                                        defaultValue={Payments[0]}
                                      />
                                    </div>
                                  </div>
                                  <div className="col-md-6">
                                    <div className="mb-3">
                                      <CommonSelect
                                        options={currencyIcon}
                                        className="select"
                                        defaultValue={currencyIcon[0]}
                                      />
                                    </div>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-md-12">
                                <div className="d-flex align-items-center justify-content-between border rounded p-2 mb-3">
                                  <div className="form-check form-switch me-4">
                                    <input
                                      className="form-check-input"
                                      type="checkbox"
                                      role="switch"
                                      id="enabe_tax"
                                      defaultChecked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="enabe_tax"
                                    >
                                      Enable Tax
                                    </label>
                                  </div>
                                  <div>
                                    <Link
                                      to="#"
                                      className="btn btn-icon btn-sm btn-soft-primary"
                                    >
                                      <i className="isax isax-setting-2 text-primary fs-16" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                            </div>
                            {/* end row */}
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="border-bottom mb-3">
                        {/* start row */}
                        <div className="row">
                          <div className="col-lg-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <h6 className="mb-3">Bill From</h6>
                                <div className="mb-3">
                                  <label className="form-label">
                                    Billed By
                                  </label>
                                  <CommonSelect
                                    options={Billed}
                                    className="select"
                                    defaultValue={Billed[1]}
                                  />
                                </div>
                                <div className="p-3 bg-light rounded border">
                                  <div className="d-flex">
                                    <div className="me-3">
                                      <span className="p-2 rounded border">
                                        <ImageWithBasePath
                                          src="assets/img/logo-small.svg"
                                          alt="image"
                                          className="img-fluid"
                                        />
                                      </span>
                                    </div>
                                    <div>
                                      <h6 className="fs-14 mb-1 fw-semibold">
                                        Kanakku Invoice Management
                                      </h6>
                                      <p className="mb-1 fs-13">
                                        15 Hodges Mews, HP12 3JL, United Kingdom
                                      </p>
                                      <p className="mb-1 fs-13">
                                        Phone : +1 54664 75945
                                      </p>
                                      <p className="mb-1 fs-13">
                                        Email : info@example.com
                                      </p>
                                      <p className="text-dark mb-0 fs-13">
                                        GST : 243E45767889
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-6">
                            <div className="card shadow-none">
                              <div className="card-body">
                                <h6 className="mb-3">Bill To</h6>
                                <div className="mb-3">
                                  <div className="d-flex align-items-center justify-content-between">
                                    <label className="form-label">
                                      Customer Name
                                    </label>
                                    <Link
                                      to="#"
                                      className="d-inline-flex align-items-center"
                                    >
                                      <i className="isax isax-add-circle5 text-primary me-1" />
                                      Add New
                                    </Link>
                                  </div>
                                  <CommonSelect
                                    options={Timesquare}
                                    className="select"
                                    defaultValue={Timesquare[1]}
                                  />
                                </div>
                                <div className="p-3 bg-light rounded border">
                                  <div className="d-flex">
                                    <div className="me-3">
                                      <span>
                                        <ImageWithBasePath
                                          src="assets/img/icons/timesquare-icon.svg"
                                          alt="image"
                                          className="img-fluid rounded"
                                        />
                                      </span>
                                    </div>
                                    <div>
                                      <h6 className="fs-14 mb-1 fw-semibold">
                                        Timesquare Tech
                                      </h6>
                                      <p className="mb-1 fs-13">
                                        299 Star Trek Drive, Florida, 32405, USA
                                      </p>
                                      <p className="mb-1 fs-13">
                                        Phone : +1 54664 75945
                                      </p>
                                      <p className="mb-1 fs-13">
                                        Email : info@example.com
                                      </p>
                                      <p className="text-dark mb-0 fs-13">
                                        GST : 243E45767889
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="border-bottom mb-3 pb-3">
                        {/* start row */}
                        <div className="row">
                          <div className="col-xl-4 col-md-6">
                            <h6 className="mb-3">Items &amp; Details</h6>
                            <div>
                              <label className="form-label">Item Type</label>
                              <div className="d-flex align-items-center mb-3">
                                <div className="form-check me-3">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    name="Radio"
                                    id="Radio-sm-1"
                                    defaultChecked
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="Radio-sm-1"
                                  >
                                    Product
                                  </label>
                                </div>
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    name="Radio"
                                    id="Radio-sm-2"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="Radio-sm-2"
                                  >
                                    Service
                                  </label>
                                </div>
                              </div>
                            </div>
                            <div className="mb-3">
                              <label className="form-label">
                                Products/Services
                              </label>
                              <CommonSelect
                                options={Item}
                                className="select"
                                defaultValue={Item[1]}
                              />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        <div className="table-responsive rounded table-nowrap border-bottom-0 border mb-3">
                          <table className="table mb-0 add-table">
                            <thead className="table-dark">
                              <tr>
                                <th>Product/Service</th>
                                <th>Quantity</th>
                                <th>Unit</th>
                                <th>Rate</th>
                                <th>Discount</th>
                                <th>Tax (%)</th>
                                <th>Amount</th>
                                <th />
                              </tr>
                            </thead>
                            <tbody className="add-tbody">
                              <tr>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Nike Jordon"
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={1}
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Pcs"
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="$1360.00"
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="0%"
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={18}
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="$1358.00"
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <div>
                                    <Link
                                      to="#"
                                      className="text-danger remove-table"
                                    >
                                      <i className="isax isax-close-circle" />
                                    </Link>
                                  </div>
                                </td>
                              </tr>
                              <tr>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Enter Product Name"
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={0}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="Unit"
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={0}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue="0%"
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={0}
                                  />
                                </td>
                                <td>
                                  <input
                                    type="text"
                                    className="form-control"
                                    defaultValue={0}
                                    style={{ minWidth: 66 }}
                                  />
                                </td>
                                <td>
                                  <div>
                                    <Link
                                      to="#"
                                      className="text-danger remove-table"
                                    >
                                      <i className="isax isax-close-circle" />
                                    </Link>
                                  </div>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                        <div>
                          <Link
                            to="#"
                            className="d-inline-flex align-items-center add-invoice-data"
                          >
                            <i className="isax isax-add-circle5 text-primary me-1" />
                            Add New
                          </Link>
                        </div>
                      </div>
                      <div className="border-bottom mb-3">
                        {/* start row */}
                        <div className="row">
                          <div className="col-lg-7">
                            <div className="mb-3">
                              <h6 className="mb-3">Extra Information</h6>
                              <div>
                                <ul
                                  className="nav nav-tabs nav-solid-primary tab-style-1 border-0 p-0 d-flex flex-wrap gap-3 mb-3"
                                  role="tablist"
                                >
                                  <li className="nav-item" role="presentation">
                                    <Link
                                      className="nav-link active d-inline-flex align-items-center border fs-12 fw-semibold rounded-2"
                                      data-bs-toggle="tab"
                                      data-bs-target="#notes"
                                      aria-current="page"
                                      to="#"
                                    >
                                      <i className="isax isax-document-text me-1" />
                                      Add Notes
                                    </Link>
                                  </li>
                                  <li className="nav-item" role="presentation">
                                    <Link
                                      className="nav-link d-inline-flex align-items-center border fs-12 fw-semibold rounded-2"
                                      data-bs-toggle="tab"
                                      data-bs-target="#terms"
                                      to="#"
                                    >
                                      <i className="isax isax-document me-1" />
                                      Add Terms &amp; Conditions
                                    </Link>
                                  </li>
                                  <li className="nav-item" role="presentation">
                                    <Link
                                      className="nav-link d-inline-flex align-items-center border fs-12 fw-semibold rounded-2"
                                      data-bs-toggle="tab"
                                      data-bs-target="#bank"
                                      to="#"
                                    >
                                      <i className="isax isax-bank me-1" />
                                      Bank Details
                                    </Link>
                                  </li>
                                </ul>
                                <div className="tab-content">
                                  <div
                                    className="tab-pane active show"
                                    id="notes"
                                    role="tabpanel"
                                  >
                                    <label className="form-label">
                                      Additional Notes
                                    </label>
                                    <textarea
                                      className="form-control"
                                      defaultValue={""}
                                    />
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="terms"
                                    role="tabpanel"
                                  >
                                    <label className="form-label">
                                      Terms &amp; Conditions
                                    </label>
                                    <textarea
                                      className="form-control"
                                      defaultValue={""}
                                    />
                                  </div>
                                  <div
                                    className="tab-pane fade"
                                    id="bank"
                                    role="tabpanel"
                                  >
                                    <label className="form-label">
                                      Account
                                    </label>
                                    <CommonSelect
                                      options={Account}
                                      className="select"
                                      defaultValue={Account[1]}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-5">
                            <div className="mb-3">
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold">Amount</h6>
                                <h6 className="fs-14 fw-semibold">$565</h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold">CGST (9%)</h6>
                                <h6 className="fs-14 fw-semibold">$18</h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold">SGST (9%)</h6>
                                <h6 className="fs-14 fw-semibold">$18</h6>
                              </div>
                              <div className="mb-3">
                                <Link
                                  to="#"
                                  className="d-inline-flex align-items-center"
                                >
                                  <i className="isax isax-add-circle5 text-primary me-1" />
                                  Add Additional Charges
                                </Link>
                              </div>
                              <div className="d-flex align-items-center justify-content-between mb-3">
                                <h6 className="fs-14 fw-semibold">Discount</h6>
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue="0%"
                                  style={{ width: 106 }}
                                />
                              </div>
                              <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                                <div className="form-check form-switch me-4">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="require_check_2"
                                    defaultChecked
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="require_check_2"
                                  >
                                    Round Off Total
                                  </label>
                                </div>
                                <h6 className="fs-14 fw-semibold">$596</h6>
                              </div>
                              <div className="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3">
                                <h6>Total (USD)</h6>
                                <h6>$596</h6>
                              </div>
                              <div className="border-bottom mb-3 pb-3">
                                <h6 className="fs-14 fw-semibold mb-1">
                                  Total In Words
                                </h6>
                                <p>Five Hundred &amp; Ninety Six Dollars</p>
                              </div>
                              <div className="mb-3">
                                <div className="mb-3">
                                  <CommonSelect
                                    options={custName}
                                    className="select"
                                    defaultValue={custName[1]}
                                  />
                                </div>
                                <p className="mb-0 text-center">OR</p>
                              </div>
                              <div className="mb-2">
                                <label className="form-label">
                                  Signature Name
                                </label>
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue="Adrian"
                                />
                              </div>
                              <div className="file-upload drag-file w-100 h-auto py-3 d-flex align-items-center justify-content-center flex-column">
                                <span className="upload-img d-block">
                                  <i className="isax isax-image text-primary me-1" />
                                  Upload Signature
                                </span>
                                <input type="file" accept="video/image" />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button
                          type="button"
                          className="btn btn-outline-white border"
                        >
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Save
                        </button>
                      </div>
                    </form>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* container */}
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
                  <div className="d-flex align-items-center justify-content-between border-bottom flex-wrap mb-3 pb-2">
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
                      <ImageWithBasePath
                        src="assets/img/invoice-logo.svg"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="row gy-3">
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
                        <h6 className="mb-2 fs-16 fw-semibold">Billing From</h6>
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
                            <ImageWithBasePath
                              src="assets/img/icons/qr.png"
                              alt=""
                            />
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
                          <h6 className="fs-14 fw-semibold text-danger">$18</h6>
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
                        <ImageWithBasePath
                          src="assets/img/icons/sign.png"
                          alt=""
                        />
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
                    <p>15 Hodges Mews, High Wycombe HP12 3JL, United Kingdom</p>
                  </div>
                  <div>
                    <ImageWithBasePath
                      src="assets/img/invoice-logo.svg"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End view notes */}
    </>
  );
};

export default AddCreditNotes;
