
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import { DatePicker } from "antd";
import CommonSelect from "../../core/common/common-select/commonSelect";
import {
  Account,
  addDiscount,
  Billed,
  currencyIcon,
  custName,
  Item,
  Payments,
  Timesquare,
} from "../../core/common/selectOption";
import ImageWithBasePath from "../../core/imageWithBasePath";

const AddDebitNotes = () => {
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
              {/* Start Breadcrumb */}
              <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
                <div>
                  <h6>
                    <Link
                      to={all_routes.debitNotes}
                      className="d-flex align-items-center "
                    >
                      <i className="isax isax-arrow-left me-2" />
                      Debit Note
                    </Link>
                  </h6>
                </div>
                <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
                  <div className="me-1">
                    <Link
                      to="#"
                      className="btn btn-outline-white d-inline-flex align-items-center"
                    >
                      <i className="isax isax-eye me-1" />
                      Preview
                    </Link>
                  </div>
                </div>
              </div>
              {/* End Breadcrumb */}
              <div className="card">
                <div className="card-body">
                  <div className="top-content">
                    <div className="purchase-header mb-3">
                      <h6>Purchase Order Details</h6>
                    </div>
                    <div>
                      {/* start row */}
                      <div className="row justify-content-between">
                        <div className="col-md-6">
                          <div className="purchase-top-content">
                            <div className="row">
                              <div className="col-md-6">
                                <div className="mb-3">
                                  <label className="form-label">
                                    Debit Note Id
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
                              <div className="col-md-12">
                                <label className="form-label">
                                  Debit Note Date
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
                              <div>
                                <Link
                                  to="#"
                                  className="d-flex align-items-center "
                                >
                                  <i className="isax isax-add-circle5 me-1 text-primary" />
                                  Add Due Date
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-4">
                          <div className="purchase-top-content">
                            <div className="row">
                              <div className="col-md-12">
                                <div className="mb-3">
                                  <div className="logo-image">
                                    <ImageWithBasePath
                                      src="assets/img/invoice-logo.svg"
                                      alt=""
                                      className="img-fluid"
                                    />
                                  </div>
                                </div>
                              </div>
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
                              <div className="col-md-12">
                                <div className="p-2 border rounded d-flex justify-content-between">
                                  <div className="d-flex align-items-center">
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
                                  </div>
                                  <div>
                                    <Link to="#">
                                      <span className="bg-primary-subtle p-1 rounded">
                                        <i className="isax isax-setting-2 text-primary" />
                                      </span>
                                    </Link>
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
                  </div>
                  <div className="bill-content pb-0">
                    {/* start row */}
                    <div className="row">
                      <div className="col-md-6">
                        <div className="card box-shadow-0">
                          <div className="card-header border-0 pb-0">
                            <h6>Bill From</h6>
                          </div>
                          <div className="card-body">
                            <div className="mb-3">
                              <label className="form-label">Billed By</label>
                              <CommonSelect
                                options={Billed}
                                className="select"
                                defaultValue={Billed[0]}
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
                                  <h6 className="fs-14 mb-1">
                                    Kanakku Invoice Management
                                  </h6>
                                  <p className="mb-0">
                                    15 Hodges Mews, HP12 3JL, United Kingdom
                                  </p>
                                  <p className="mb-0">Phone : +1 54664 75945</p>
                                  <p className="mb-0">
                                    Email : info@example.com
                                  </p>
                                  <p className="text-dark mb-0">
                                    GST : 243E45767889
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col-md-6">
                        <div className="card box-shadow-0">
                          <div className="card-header border-0 pb-0">
                            <h6>Bill To</h6>
                          </div>
                          <div className="card-body">
                            <div className="mb-3">
                              <div className="d-flex align-items-center justify-content-between">
                                <label className="form-label">
                                  Vendor Name
                                </label>
                                <Link
                                  to="#"
                                  className="d-flex align-items-center"
                                >
                                  <i className="isax isax-add-circle5 text-primary me-1" />
                                  Add New
                                </Link>
                              </div>
                              <CommonSelect
                                options={Timesquare}
                                className="select"
                                defaultValue={Timesquare[0]}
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
                                  <h6 className="fs-14 mb-1">
                                    Timesquare Tech
                                  </h6>
                                  <p className="mb-0">
                                    299 Star Trek Drive, Florida, 32405, USA
                                  </p>
                                  <p className="mb-0">Phone : +1 54664 75945</p>
                                  <p className="mb-0">
                                    Email : info@example.com
                                  </p>
                                  <p className="text-dark mb-0">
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
                  <div className="items-details">
                    <div className="purchase-header mb-3">
                      <h6>Items &amp; Details</h6>
                    </div>
                    {/* start row */}
                    <div className="row">
                      <div className="col-md-4">
                        <div className="mb-3">
                          <h6 className="fs-14 mb-1">Item Type</h6>
                          <div className="d-flex align-items-center gap-3">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="flexRadioDefault"
                                id="flexRadioDefault1"
                                defaultChecked
                              />
                              <label
                                className="form-check-label"
                                htmlFor="flexRadioDefault1"
                              >
                                Product
                              </label>
                            </div>
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="radio"
                                name="flexRadioDefault"
                                id="flexRadioDefault2"
                              />
                              <label
                                className="form-check-label"
                                htmlFor="flexRadioDefault2"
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
                            defaultValue={Item[0]}
                          />
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    {/* Table list start */}
                    <div className="table-responsive rounded border-bottom-0 border mb-3">
                      <table className="table table-nowrap add-table mb-0">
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
                            <td></td>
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
                    {/* Table list end */}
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
                  <div className="extra-info">
                    {/* start row */}
                    <div className="row">
                      <div className="col-md-7">
                        <div className="mb-3">
                          <h6 className="mb-3">Extra Information</h6>
                          <div>
                            <ul
                              className="nav nav-tabs nav-solid-primary mb-3"
                              role="tablist"
                            >
                              <li className="nav-item me-2" role="presentation">
                                <Link
                                  className="nav-link active border fs-12 fw-semibold rounded"
                                  data-bs-toggle="tab"
                                  data-bs-target="#notes"
                                  aria-current="page"
                                  to="#"
                                >
                                  <i className="isax isax-document-text me-1" />
                                  Add Notes
                                </Link>
                              </li>
                              <li className="nav-item me-2" role="presentation">
                                <Link
                                  className="nav-link border fs-12 fw-semibold rounded"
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
                                  className="nav-link border fs-12 fw-semibold rounded"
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
                                <label className="form-label">Account</label>
                                <CommonSelect
                                  options={Account}
                                  className="select"
                                  defaultValue={Account[0]}
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                      <div className="col-md-5">
                        <ul className="mb-0 ps-0 list-unstyled">
                          <li className="mb-3">
                            <div className="d-flex align-items-center justify-content-between">
                              <p className="fw-semibold fs-14 text-gray-9 mb-0">
                                Amount
                              </p>
                              <h6 className="fs-14">$ 565</h6>
                            </div>
                          </li>
                          <li className="mb-3">
                            <div className="d-flex align-items-center justify-content-between">
                              <p className="fw-semibold fs-14 text-gray-9 mb-0">
                                CGST (9%)
                              </p>
                              <h6 className="fs-14">$18</h6>
                            </div>
                          </li>
                          <li className="mb-3">
                            <div className="d-flex align-items-center justify-content-between">
                              <p className="fw-semibold fs-14 text-gray-9 mb-0">
                                SGST (9%)
                              </p>
                              <h6 className="fs-14">$18</h6>
                            </div>
                          </li>
                          <li className="mb-3">
                            <Link to="#" className="d-flex align-items-center ">
                              <i className="isax isax-add-circle5 text-primary me-1" />
                              Add Additional Charges
                            </Link>
                          </li>
                          <li className="mb-3">
                            <div className="d-flex align-items-center justify-content-between">
                              <p className="fw-semibold fs-14 text-gray-9 mb-0">
                                Discount
                              </p>
                              <div>
                                <CommonSelect
                                  options={addDiscount}
                                  className="select"
                                  defaultValue={addDiscount[0]}
                                />
                              </div>
                            </div>
                          </li>
                          <li className="pb-2 border-gray border-bottom">
                            <div className="p-2 d-flex justify-content-between">
                              <div className="d-flex align-items-center">
                                <div className="form-check form-switch me-4">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id="enabe_tax1"
                                    defaultChecked
                                  />
                                  <label
                                    className="form-check-label"
                                    htmlFor="enabe_tax1"
                                  >
                                    Round Off Total
                                  </label>
                                </div>
                              </div>
                              <div>
                                <h6 className="fs-14">$596</h6>
                              </div>
                            </div>
                          </li>
                          <li className="mt-3 pb-3 border-bottom border-gray">
                            <div className="d-flex align-items-center justify-content-between">
                              <h6>Total (USD)</h6>
                              <h6>$ 596</h6>
                            </div>
                          </li>
                          <li className="mt-3 pb-3 border-bottom border-gray">
                            <h6 className="fs-14 fw-semibold">
                              Total In Words
                            </h6>
                            <p>Five Hundred &amp; Ninety Six Dollars</p>
                          </li>
                          <li className="mt-3 mb-3">
                            <div>
                              <CommonSelect
                                options={custName}
                                className="select"
                                defaultValue={custName[0]}
                              />
                            </div>
                          </li>
                          <li className="mb-3">
                            <div className="d-flex align-items-center justify-content-center">
                              OR
                            </div>
                          </li>
                          <li className="mb-2">
                            <div className="mb-3">
                              <label className="form-label">
                                Signature Name
                              </label>
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="Adrian"
                              />
                            </div>
                          </li>
                          <li>
                            <div className="singnature-upload bg-light d-flex align-items-center justify-content-center">
                              <div className="drag-upload-btn bg-light position-relative mb-2 fs-14 fw-normal text-gray-5">
                                <i className="isax isax-image me-1 text-primary" />
                                Upload Image
                                <input
                                  type="file"
                                  className="form-control image-sign"
                                  multiple
                                />
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                  </div>
                </div>
                {/* end card body */}
                <div className=" card-footer d-flex align-items-center justify-content-between">
                  <button type="button" className="btn btn-outline-white">
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Create New
                  </button>
                </div>
                {/* end card footer */}
              </div>
              {/* end card */}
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
    </>
  );
};

export default AddDebitNotes;
