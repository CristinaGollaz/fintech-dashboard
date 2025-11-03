import { Link } from "react-router"
import { all_routes } from "../../../router/all_routes"
import CommonSelect from "../../../../core/common/common-select/commonSelect"
import { city, country, state, Status } from "../../../../core/common/selectOption"


const Modal = () => {
  return (
    <>
  {/*  Start Add Modal  */}
  <div id="add_modal" className="modal fade">
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h4 className="modal-title">New Branch</h4>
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
              <div className="col-md-12">
                <div className="d-flex align-items-center mb-3">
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
                    <span className="text-gray-9">
                      JPG or PNG format, not exceeding 5MB.
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="mb-3">
                  <label className="form-label">
                    Branch Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
              </div>
              <div className="col-md-12">
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input type="text" className="form-control" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Country</label>
                  <CommonSelect
                        options={country}
                        className="select"
                        defaultValue={country[0]}
                      />

                </div>
              </div>
              {/* end col */}
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">
                    City <span className="text-danger">*</span>
                  </label>
                  <CommonSelect
                        options={city}
                        className="select"
                        defaultValue={city[0]}
                      />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">State</label>
                  <CommonSelect
                        options={state}
                        className="select"
                        defaultValue={state[0]}
                      />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">
                    Zip Code <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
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
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content">
        <div className="modal-header">
          <h4 className="modal-title">Edit Branch</h4>
          <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-x" />
          </button>
        </div>
        <form >
          <div className="modal-body pb-1">
            <div className="row">
              <div className="col-md-12">
                <div className="d-flex align-items-center mb-3">
                  <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                    <div className="position-relative d-flex align-items-center">
                      <img
                        src="assets/img/branch/branch-03.png"
                        className="avatar avatar-xl "
                        alt="User Img"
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
                    <span className="text-gray-9">
                      JPG or PNG format, not exceeding 5MB.
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="mb-3">
                  <label className="form-label">
                    Branch Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Maple Groove"
                  />
                </div>
              </div>
              <div className="col-md-12">
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="14, 2nd Avenue Valley Street"
                  />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">Country</label>
                  <CommonSelect
                        options={country}
                        className="select"
                        defaultValue={country[0]}
                      />

                </div>
              </div>
              {/* end col */}
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">
                    City <span className="text-danger">*</span>
                  </label>
                 <CommonSelect
                        options={city}
                        className="select"
                        defaultValue={city[0]}
                      />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">State</label>
                  <CommonSelect
                        options={state}
                        className="select"
                        defaultValue={state[0]}
                      />
                </div>
              </div>
              <div className="col-md-6">
                <div className="mb-3">
                  <label className="form-label">
                    Zip Code <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue={4558}
                  />
                </div>
              </div>
              <div className="col-md-12">
                <div className="mb-3">
                  <label className="form-label">Status</label>
                   <CommonSelect
                        options={Status}
                        className="select"
                        defaultValue={Status[0]}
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
            <img src="assets/img/icons/delete.svg" alt="img" />
          </div>
          <h6 className="mb-1">Delete Branch</h6>
          <p className="mb-3">Are you sure, you want to delete Branch?</p>
          <div className="d-flex justify-content-center">
            <Link
              to="#"
              className="btn btn-outline-white me-3"
              data-bs-dismiss="modal"
            >
              Cancel
            </Link>
            <Link to={all_routes.branch} className="btn btn-primary">
              Yes, Delete
            </Link>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Delete Modal  */}
</>
  )
}

export default Modal