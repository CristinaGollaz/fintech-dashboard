
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { packageStatus, Role } from "../../core/common/selectOption";
import PredefinedDatePicker from "../../core/common/datePicker";

const UsersListModal = () => {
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
              <label className="form-label">Users</label>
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
                <div className="dropdown-menu shadow-lg w-100 dropdown-info p-3">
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
                            src="assets/img/users/user-16.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Sarah Michelle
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
                            src="assets/img/users/user-26.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Daniel Patrick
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
                            src="assets/img/users/user-27.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Emily Lauren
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
                            src="assets/img/users/user-28.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Braun Kelton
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
                <div className="dropdown-menu shadow-lg w-100 dropdown-info p-2">
                  <ul className="mb-3">
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-success me-1" />
                        Active
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                        Inactive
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
                </div>{" "}
                {/* end col */}
                <div className="col-6">
                  <button
                    data-bs-dismiss="offcanvas"
                    className="btn btn-primary w-100"
                    id="filter-submit"
                  >
                    Submit
                  </button>
                </div>{" "}
                {/* end col */}
              </div>{" "}
              {/* end row */}
            </div>
          </form>
        </div>
      </div>
      {/* End Filter */}
      {/* Start Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add New User</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>{" "}
            {/* end modal-header */}
            <form>
              <div className="modal-body pb-0">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <span className="text-gray-9 fw-bold mb-2 d-flex">
                        Image
                      </span>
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
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        First Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Last Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        User Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Email<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label d-block">
                        Phone Number<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" id="phone" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <div className="position-relative" id="passwordInput">
                        <input
                          type="password"
                          className="pass-inputs form-control"
                        />
                        <span className="isax toggle-passwords isax-eye-slash text-gray-7 fs-14" />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Confirm Password
                        <span className="text-danger ms-1">*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type="password"
                          className="pass-inputa form-control"
                        />
                        <span className="isax toggle-passworda isax-eye-slash text-gray-7 fs-14" />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Role</label>
                      <CommonSelect
                        options={Role}
                        className="select"
                        defaultValue={Role[0]}
                        />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Status</label>
                      <CommonSelect
                        options={packageStatus}
                        className="select"
                        defaultValue={packageStatus[0]}
                        />
                    </div>
                  </div>{" "}
                  {/* end col */}
                </div>{" "}
                {/* end row */}
              </div>{" "}
              {/* end modal-body */}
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
              </div>{" "}
              {/* end modal-footer */}
            </form>
          </div>{" "}
          {/* end modal-content */}
        </div>
      </div>
      {/* End Modal */}
      {/* Start Modal  */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit User</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>{" "}
            {/* end modal-header */}
            <form>
              <div className="modal-body pb-0">
                <div className="row">
                  <div className="col-md-12">
                    <div className="mb-3">
                      <span className="text-gray-9 fw-bold mb-2 d-flex">
                        Image
                      </span>
                      <div className="d-flex align-items-center">
                        <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                          <div className="position-relative d-flex align-items-center">
                            <ImageWithBasePath
                              src="assets/img/users/user-26.jpg"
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
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        First Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Daniel"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Last Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Patrick"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-12">
                    <div className="mb-3">
                      <label className="form-label">
                        User Name<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="Daniel Patrick"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Email<span className="text-danger ms-1">*</span>
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        defaultValue="danial@example.com"
                      />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label d-block">
                        Phone Number<span className="text-danger ms-1">*</span>
                      </label>
                      <input type="text" className="form-control" id="phone2" />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Password</label>
                      <div className="position-relative" id="passwordInput1">
                        <input
                          type="password"
                          className="pass-inputs form-control"
                          defaultValue={123456}
                        />
                        <span className="isax toggle-passwords isax-eye-slash text-gray-7 fs-14" />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">
                        Confirm Password
                        <span className="text-danger ms-1">*</span>
                      </label>
                      <div className="position-relative">
                        <input
                          type="password"
                          className="pass-inputa form-control"
                          defaultValue={123456}
                        />
                        <span className="isax toggle-passworda isax-eye-slash text-gray-7 fs-14" />
                      </div>
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Role</label>
                      <CommonSelect
                        className="select"
                        options={Role}
                        defaultValue={Role[1]}
                    />
                    </div>
                  </div>{" "}
                  {/* end col */}
                  <div className="col-md-6">
                    <div className="mb-3">
                      <label className="form-label">Status</label>
                      <CommonSelect
                        className="select"
                        options={packageStatus}
                        defaultValue={packageStatus[1]}
                    />
                    </div>
                  </div>{" "}
                  {/* end col */}
                </div>{" "}
                {/* end row */}
              </div>{" "}
              {/* end modal-body */}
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
              </div>{" "}
              {/* end modal-footer */}
            </form>
          </div>{" "}
          {/* end modal-content */}
        </div>
      </div>
      {/* End Modal */}
      {/* Start Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete User</h6>
              <p className="mb-3">Are you sure, you want to delete User?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.users} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>{" "}
            {/* end modal-body */}
          </div>{" "}
          {/* end modal-content */}
        </div>
      </div>
      {/* End Modal  */}
    </>
  );
};

export default UsersListModal;
