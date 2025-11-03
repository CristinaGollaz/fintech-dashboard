import { Link } from "react-router";
import ImageWithBasePath from "../../../../core/imageWithBasePath";
import CommonSelect from "../../../../core/common/common-select/commonSelect";
import {
  BranchOption,
  Employee,
  From_Branch,
  TO_Branch,
} from "../../../../core/common/selectOption";
import { all_routes } from "../../../router/all_routes";
import { useState } from "react";
import { DatePicker } from "antd";

const Modal = () => {
  const [quantity, setQuantity] = useState(2);

  // Add this state for supplier selection
  const [branchOrSupplier, setBranchOrSupplier] = useState(BranchOption[0]);

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1)); // Prevent quantity < 1
  };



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
              <label className="form-label">Product</label>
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
                        Energizer AA Batteries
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
                        Nestlé Chocolate Bar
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
                        Colgate Toothpaste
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
                        Gillette Fusion Razor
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
              <label className="form-label">From</label>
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
                        Maple Grove
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        Oakwood
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        East Valley
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        Blue Lake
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
              <label className="form-label">To</label>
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
                        The Idea Forge
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        InnoHub
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        ThinkTank
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        SparkSpace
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
              <label className="form-label">Updated On</label>
              <div className="input-group position-relative">
                <DatePicker className="form-control" suffixIcon={null} />

                <span className="input-icon-addon fs-16 text-dark">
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
      {/*  Start Add Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">New Stock Transfer</h4>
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
              <div className="modal-body pb-1">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        From Branch <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={From_Branch}
                        className="select"
                        defaultValue={From_Branch[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        To Branch <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={TO_Branch}
                        className="select"
                        defaultValue={TO_Branch[0]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3 supplier-content">
                      <label className="form-label">
                        Branch / Supplier <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={BranchOption}
                        className="select"
                        value={branchOrSupplier}
                        onChange={(selected: any) =>
                          setBranchOrSupplier(selected)
                        }
                      />
                    </div>
                  </div>
                  {/* Show supplier-field only if "Supplier" is selected */}
                  {branchOrSupplier?.value === "Supplier" && (
                    <div className="col-md-12">
                      <div className="mb-3 supplier-field">
                        <label className="form-label">
                          Select Supplier <span className="text-danger">*</span>
                        </label>
                        <CommonSelect
                          options={Employee}
                          className="select"
                          defaultValue={Employee[0]}
                        />
                      </div>
                    </div>
                  )}
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Reference Number <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <div
                        className="input-icon input-icon-start position-relative mb-3"
                        id="dropdownMenuClickable2"
                        data-bs-toggle="dropdown"
                        data-bs-auto-close="outside"
                      >
                        <span className="input-icon-addon text-dark">
                          <i className="isax isax-search-normal" />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search Product"
                          defaultValue="Energizer"
                        />
                      </div>
                      <ul
                        className="dropdown-menu dropdown-menu-end dropdown-search"
                        aria-labelledby="dropdownMenuClickable2"
                      >
                        <li>
                          <Link
                            to="#"
                            className="dropdown-item d-flex align-items-center"
                          >
                            <ImageWithBasePath
                              src="assets/img/branch/branch-01.png"
                              className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              alt=""
                            />
                            Energizer AA Batteries
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="#"
                            className="dropdown-item d-flex align-items-center"
                          >
                            <ImageWithBasePath
                              src="assets/img/branch/branch-01.png"
                              className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              alt=""
                            />
                            Energizer AA Batteries
                          </Link>
                        </li>
                        <li>
                          <div className="d-flex align-items-center justify-content-between gap-2 mt-2">
                            <button
                              type="button"
                              className="btn btn-outline-white w-100"
                              data-bs-dismiss="modal"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn btn-primary w-100"
                            >
                              Select
                            </button>
                          </div>
                        </li>
                      </ul>
                      <div className="bg-light rounded text-center p-3">
                        <p className="text-dark">No Item Selected</p>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Notes</label>
                      <textarea
                        className="form-control"
                        rows={3}
                        defaultValue={""}
                      />
                    </div>
                  </div>
                  {branchOrSupplier?.value === "Supplier" &&
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Expected date</label>
                      <input type="text" className="form-control" value="05-07-2025" disabled />
                    </div>
                  </div>
  }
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
                  Create New
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Add Modal */}
      {/* Start Edit Modal  */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Stock Transfer</h4>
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
              <div className="modal-body pb-1">
                <div className="row">
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        From Branch <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={From_Branch}
                        className="select"
                        defaultValue={From_Branch[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        TO Branch <span className="text-danger">*</span>
                      </label>
                      <CommonSelect
                        options={TO_Branch}
                        className="select"
                        defaultValue={TO_Branch[1]}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        Reference Number <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue={345467}
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <div
                        className="input-icon input-icon-start position-relative mb-3"
                        id="dropdownMenuClickable"
                        data-bs-toggle="dropdown"
                        data-bs-auto-close="outside"
                      >
                        <span className="input-icon-addon text-dark">
                          <i className="isax isax-search-normal" />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search Product"
                          defaultValue="Energizer"
                        />
                      </div>
                      <ul
                        className="dropdown-menu dropdown-menu-end dropdown-search"
                        aria-labelledby="dropdownMenuClickable"
                      >
                        <li>
                          <Link
                            to="#"
                            className="dropdown-item d-flex align-items-center"
                          >
                            <ImageWithBasePath
                              src="assets/img/branch/branch-01.png"
                              className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              alt=""
                            />
                            Energizer AA Batteries
                          </Link>
                        </li>
                        <li>
                          <Link
                            to="#"
                            className="dropdown-item d-flex align-items-center"
                          >
                            <ImageWithBasePath
                              src="assets/img/branch/branch-01.png"
                              className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              alt=""
                            />
                            Energizer AA Batteries
                          </Link>
                        </li>
                        <li>
                          <div className="d-flex align-items-center justify-content-between gap-2 mt-2">
                            <button
                              type="button"
                              className="btn btn-outline-white w-100"
                              data-bs-dismiss="modal"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="btn btn-primary w-100"
                            >
                              Select
                            </button>
                          </div>
                        </li>
                      </ul>
                      <div className="bg-light rounded p-3">
                        <div className="table-responsive">
                          <table className="table table-nowrap border">
                            <thead className="thead-light">
                              <tr>
                                <th>Product</th>
                                <th>SKU</th>
                                <th>Category</th>
                                <th>Quantity</th>
                                <th />
                              </tr>
                            </thead>
                            <tbody>
                              <tr>
                                <td className="bg-white">
                                  <div className="d-flex align-items-center">
                                    <Link
                                      to="#"
                                      className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                                    >
                                      <ImageWithBasePath
                                        src="assets/img/stocks/stock-01.jpg"
                                        className="rounded-circle"
                                        alt="img"
                                      />
                                    </Link>
                                    <div>
                                      <h6 className="fs-14 fw-medium mb-0">
                                        <Link to="#">
                                          Energizer AA Batteries
                                        </Link>
                                      </h6>
                                    </div>
                                  </div>
                                </td>
                                <td className="bg-white">56456498</td>
                                <td className="bg-white">Electronics</td>
                                <td className="bg-white">
                                  <div className="product-quantity">
                                    <span
                                      className="quantity-btn"
                                      onClick={handleDecrement}
                                      style={{ cursor: "pointer" }}
                                    >
                                      <i className="isax isax-minus-cirlce5 text-dark fs-16" />
                                    </span>
                                    <input
                                      type="text"
                                      className="quntity-input bg-transparent"
                                      value={quantity}
                                      readOnly
                                    />
                                    <span
                                      className="quantity-btn"
                                      onClick={handleIncrement}
                                      style={{ cursor: "pointer" }}
                                    >
                                      <i className="isax isax-add-circle5 text-primary fs-16" />
                                    </span>
                                  </div>
                                </td>
                                <td className="bg-white">
                                  <Link to="#">
                                    <i className="isax isax-trash text-danger fs-16" />
                                  </Link>
                                </td>
                              </tr>
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">Notes</label>
                      <textarea
                        className="form-control"
                        rows={3}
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
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* End Edit Modal */}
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
              <h6 className="mb-1">Delete Stock Trasfer</h6>
              <p className="mb-3">
                Are you sure, you want to delete stock trasfer?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.stockTransfer} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete Modal  */}
      {/* Start Approve Modal  */}
      <div className="modal fade" id="Approve_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/tick-circle.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Approve Stock Transfer</h6>
              <p className="mb-3">
                Are you sure,  you want to Accept this Stock Update?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Back
                </Link>
                <Link to={all_routes.stockTransfer} className="btn btn-primary">
                  Yes, Approve
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Approve Modal  */}
      {/* Start Cancel Modal  */}
      <div className="modal fade" id="Cancel_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/close-circle.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Cancel Stock Transfer</h6>
              <p className="mb-3">
                Are you sure,  you want to Cancel this Stock Update?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Back
                </Link>
                <Link to={all_routes.stockTransfer} className="btn btn-primary">
                  Yes, Cancel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Cancel Modal  */}
    </>
  );
};

export default Modal;
