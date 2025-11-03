
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { Units, Item, inventoryStatus } from "../../core/common/selectOption";
import PredefinedDatePicker from "../../core/common/datePicker";
import { all_routes } from "../router/all_routes";

const InventoryListModal = () => {
  return (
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
              <label className="form-label">Product/Service</label>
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
                            src="assets/img/products/product-01.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Apple iPhone 15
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
                            src="assets/img/products/product-02.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Dell XPS 13 9310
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
                            src="assets/img/products/product-03.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Bose QuietComfort 45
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
                            src="assets/img/products/product-04.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Nike Dri-FIT T-shirt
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
                            src="assets/img/products/product-05.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Adidas Ultraboost 22 Running Shoe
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
                            src="assets/img/products/product-06.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Samsung French Door Refrigerator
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
              <label className="form-label">Unit</label>
              <CommonSelect
                className="select"
                options={Units}
                defaultValue={Units[0]}
              />
            </div>
            <div>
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
      {/*  StartAdd Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Inventory</h4>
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
                  <label className="form-label">
                    Item Type <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex align-items-center">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-1"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-1">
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
                      <label className="form-check-label" htmlFor="Radio-sm-2">
                        Service
                      </label>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Item <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                    className="select"
                    options={Item}
                    defaultValue={Item[0]}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Code</label>
                      <input type="text" className="form-control" readOnly />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Units</label>
                      <input type="text" className="form-control" readOnly />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Selling Price ($)</label>
                      <input type="text" className="form-control" readOnly />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Purchase Price ($)</label>
                      <input type="text" className="form-control" readOnly />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Quantity <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Status <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={inventoryStatus}
                        defaultValue={inventoryStatus[0]}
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
      {/* End Add Modal */}
      {/* Start Edit Modal  */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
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
                  <label className="form-label">
                    Item Type <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex align-items-center">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-3"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-3">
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
                      <label className="form-check-label" htmlFor="Radio-sm-4">
                        Service
                      </label>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Item <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                    className="select"
                    options={Item}
                    defaultValue={Item[1]}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Code</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="PR00025"
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Units</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Box"
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Selling Price ($)</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={98}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Purchase Price ($)</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={78}
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Quantity <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={15}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Status <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={inventoryStatus}
                        defaultValue={inventoryStatus[1]}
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
                  Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Edit Modal */}
      {/* Start Add Stockin Modal  */}
      <div id="add_stockin" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Stock In</h4>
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
                  <label className="form-label">
                    Item Type <span className="text-danger">*</span>
                  </label>
                  <div className="d-flex align-items-center">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-5"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-5">
                        Product
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-6"
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-6">
                        Service
                      </label>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Item<span className="text-danger ms-1">*</span>
                  </label>
                  <CommonSelect
                    className="select"
                    options={Item}
                    defaultValue={Item[1]}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Code</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="PR00025"
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Units<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Units}
                        defaultValue={Units[2]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Quantity<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={15}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">Notes</label>
                      <textarea
                        className="form-control"
                        rows={2}
                        defaultValue={""}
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
                  Add Quantity
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Add Stockin Modal */}
      {/* Start Add Stockout Modal  */}
      <div id="add_stockout" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Stock Out</h4>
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
                  <label className="form-label">
                    Item Type<span className="text-danger ms-1">*</span>
                  </label>
                  <div className="d-flex align-items-center">
                    <div className="form-check me-3">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-7"
                        defaultChecked
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-7">
                        Product
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="Radio"
                        id="Radio-sm-8"
                      />
                      <label className="form-check-label" htmlFor="Radio-sm-8">
                        Service
                      </label>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Item <span className="text-danger ms-1">*</span>
                  </label>
                  <CommonSelect
                    className="select"
                    options={Item}
                    defaultValue={Item[2]}
                  />
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Code</label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="PR00025"
                        readOnly
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Units<span className="text-danger ms-1">*</span>
                      </label>
                      <CommonSelect
                        className="select"
                        options={Units}
                        defaultValue={Units[2]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Quantity<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={15}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">Notes</label>
                      <textarea
                        className="form-control"
                        rows={2}
                        defaultValue={""}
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
                  Remove Quantity
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Add Stockout Modal */}
      {/* Start View History Modal  */}
      <div id="view_history" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Inventory History</h4>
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
              <div className="bg-light d-flex align-items-center justify-content-between flex-wrap row-gap-3 p-3 rounded mb-3">
                <div>
                  <h6 className="fs-14 fw-semibold mb-1">Apple iPhone 15</h6>
                  <span className="text-primary">PR00014</span>
                </div>
                <div className="d-flex align-items-center">
                  <button type="button" className="btn btn-outline-white me-3">
                    <i className="isax isax-document-like me-1" />
                    Download PDF
                  </button>
                  <button type="button" className="btn btn-outline-white">
                    <i className="isax isax-printer me-1" />
                    Print
                  </button>
                </div>
              </div>
              {/* Table List */}
              <div className="table-responsive border border-bottom-0">
                <table className="table">
                  <thead className="thead-light">
                    <tr>
                      <th>Date</th>
                      <th>Unit</th>
                      <th>Adjustments</th>
                      <th>Stock</th>
                      <th className="no-sort">Reason</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          06 Jan 2025, 04:12 AM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-success fw-medium">+2</td>
                      <td>2</td>
                      <td className="text-dark">Transfer</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          12 Jan 2025, 06:12 AM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-danger fw-medium">-4</td>
                      <td>12</td>
                      <td className="text-dark">Sale</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          13 Jan 2025, 05:13 PM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-success fw-medium">+14</td>
                      <td>34</td>
                      <td className="text-dark">Sale</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          18 Jan 2025, 08:16 AM
                        </h6>
                      </td>
                      <td className="text-dark">Pack</td>
                      <td className="text-success fw-medium">+45</td>
                      <td>24</td>
                      <td className="text-dark">Sale</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          22 Jan 2025, 09:20 PM
                        </h6>
                      </td>
                      <td className="text-dark">Pack</td>
                      <td className="text-danger fw-medium">-2</td>
                      <td>13</td>
                      <td className="text-dark">Damage</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          26 Jan 2025, 04:45 AM
                        </h6>
                      </td>
                      <td className="text-dark">Liter</td>
                      <td className="text-success fw-medium">+55</td>
                      <td>67</td>
                      <td className="text-dark">Transfer</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          31 Jan 2025, 09:22 APM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-success fw-medium">+47</td>
                      <td>13</td>
                      <td className="text-dark">Damage</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          02 Feb 2025, 05:16 AM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-success fw-medium">+32</td>
                      <td>25</td>
                      <td className="text-dark">Sale</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          04 Feb 2025, 08:12 AM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-danger fw-medium">-6</td>
                      <td>24</td>
                      <td className="text-dark">Damage</td>
                    </tr>
                    <tr>
                      <td>
                        <h6 className="fw-medium fs-14">
                          06 Feb 2025, 09:22 AM
                        </h6>
                      </td>
                      <td className="text-dark">Piece</td>
                      <td className="text-success fw-medium">+5</td>
                      <td>65</td>
                      <td className="text-dark">Sale</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* /Table List */}
            </div>
          </div>
        </div>
      </div>
      {/* End View History Modal */}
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
                <Link to={all_routes.inventory} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default InventoryListModal;
