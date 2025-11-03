import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";
import { DatePicker } from "antd";
import {
  account,
  billForm,
  createQuotation,
  Currency,
  customerName,
  percentage,
  products_services,
  signaturName,
  StatusQuotation,
} from "../../core/common/selectOption";
import CommonSelect from "../../core/common/common-select/commonSelect";
import {  useState } from "react";

const EditDeliveryChallans = () => {
  const getModalContainer = () => {
    const modalElement = document.getElementById("modal-datepicker");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
  };

  const [rows, setRows] = useState([{ id: Date.now() }]);

  const addRow = () => {
    setRows([...rows, { id: Date.now() }]);
  };

  const removeRow = (id: number) => {
    setRows(rows.filter((row) => row.id !== id));
  };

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
            <div className="col-md-11 mx-auto">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6>
                    <Link to={all_routes.deliveryChallans}>
                      <i className="isax isax-arrow-left me-2" />
                      Delivery Challan
                    </Link>
                  </h6>
                  <Link
                    to="#"
                    className="btn btn-outline-white d-inline-flex align-items-center"
                  >
                    <i className="isax isax-eye me-1" />
                    Preview
                  </Link>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h6 className="mb-3">Delivery Challan Details</h6>
                    <form>
                      <div className="border-bottom mb-3 pb-1">
                        {/* start row */}
                        <div className="row justify-content-between">
                          <div className="col-xl-5 col-lg-7">
                            {/* start row */}
                            <div className="row gx-3">
                              <div className="col-md-12">
                                <label className="form-label">
                                  Document Title
                                </label>
                                <div className="d-flex align-items-center mb-3">
                                  <div className="form-check me-3">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      name="Radio-2"
                                      id="Radio-sm-1"
                                      defaultChecked
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="Radio-sm-1"
                                    >
                                      Quotation
                                    </label>
                                  </div>
                                  <div className="form-check">
                                    <input
                                      className="form-check-input"
                                      type="radio"
                                      name="Radio-2"
                                      id="Radio-sm-2"
                                    />
                                    <label
                                      className="form-check-label"
                                      htmlFor="Radio-sm-2"
                                    >
                                      Estimate
                                    </label>
                                  </div>
                                </div>
                              </div>
                              {/* end col */}
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Quotation ID
                                  </label>
                                  <input
                                    type="text"
                                    className="form-control"
                                    placeholder="{1254569}"
                                    readOnly
                                  />
                                </div>
                              </div>
                              {/* end col */}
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
                              {/* end col */}
                              <div className="col-lg-12">
                                <label className="form-label">
                                  Quotation Date
                                </label>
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
                              {/* end col */}
                              <div className="col-lg-12">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Create Quotation with/without GST
                                  </label>
                                  <CommonSelect
                                    options={createQuotation}
                                    className="select"
                                    defaultValue={createQuotation[0]}
                                  />
                                </div>
                              </div>
                              {/* end col */}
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
                              {/* end col */}
                            </div>
                            {/* end row */}
                          </div>
                          {/* end col */}
                          <div className="col-xl-4 col-lg-5">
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
                                        options={StatusQuotation}
                                        className="select"
                                        defaultValue={StatusQuotation[0]}
                                      />
                                    </div>
                                  </div>
                                  <div className="col-md-6">
                                    <div className="mb-3">
                                      <CommonSelect
                                        options={Currency}
                                        className="select"
                                        defaultValue={Currency[0]}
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
                                    options={billForm}
                                    className="select"
                                    defaultValue={billForm[0]}
                                  />
                                </div>
                                <div className="bg-light border rounded p-3 d-flex align-items-start">
                                  <span className="avatar avatar-lg border flex-shrink-0 me-3">
                                    <ImageWithBasePath
                                      src="assets/img/logo-small.svg"
                                      alt=""
                                    />
                                  </span>
                                  <div>
                                    <h6 className="fs-14 fw-semibold mb-1">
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
                                    <p className="text-dark fs-13">
                                      GST : 243E45767889
                                    </p>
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
                                <div>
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
                                  <div className="mb-3">
                                    <CommonSelect
                                      options={customerName}
                                      className="select"
                                      defaultValue={customerName[0]}
                                    />
                                  </div>
                                  <div className="bg-light border rounded p-3 d-flex align-items-start">
                                    <span className="avatar avatar-lg border bg-dark flex-shrink-0 me-3">
                                      <ImageWithBasePath
                                        src="assets/img/icons/black-icon.png"
                                        alt=""
                                      />
                                    </span>
                                    <div>
                                      <h6 className="fs-14 fw-semibold mb-1">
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
                                      <p className="text-dark fs-13">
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
                                    id="Radio-sm-3"
                                    defaultChecked
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="Radio-sm-3"
                                  >
                                    Product
                                  </label>
                                </div>
                                <div className="form-check">
                                  <input
                                    className="form-check-input"
                                    type="radio"
                                    name="Radio"
                                    id="Radio-sm-4"
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="Radio-sm-4"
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
                                options={products_services}
                                className="select"
                                defaultValue={products_services[0]}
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
                                  <CommonSelect
                                    options={percentage}
                                    className="select"
                                    defaultValue={percentage[0]}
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
                              {rows.map((row) => (
                              <tr key={row.id}>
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
                                  <CommonSelect
                                    options={percentage}
                                    className="select"
                                    defaultValue={percentage[0]}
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
                                      onClick={() => removeRow(row.id)}
                                    >
                                      <i className="isax isax-close-circle" />
                                    </Link>
                                  </div>
                                </td>
                              </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                        <div>
                          <Link
                            to="#"
                            className="d-inline-flex align-items-center add-invoice-data"
                            onClick={addRow}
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
                                      options={account}
                                      className="select"
                                      defaultValue={account[0]}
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
                                    options={signaturName}
                                    className="select"
                                    defaultValue={signaturName[0]}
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
                        <button type="button" className="btn btn-outline-white">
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
    </>
  );
};

export default EditDeliveryChallans;
