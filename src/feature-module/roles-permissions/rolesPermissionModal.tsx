
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const RolesPermissionModal = () => {
  return (
    <>
      {/* Start Add Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h4 className="modal-title">Add New Role</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            {/* End modal header */}
            <form>
              <div className="modal-body">
                <div className="mb-0">
                  <label className="form-label">Role Name</label>
                  <input type="text" className="form-control" />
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
                  Create
                </button>
              </div>
            </form>
          </div>
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* / End Add Modal */}
      {/* Start Edit Modal  */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h4 className="modal-title">Edit Role</h4>
              <button
                type="button"
                className="btn-close btn-close-modal custom-btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              >
                <i className="fa-solid fa-x" />
              </button>
            </div>
            {/* End modal header */}
            <form>
              <div className="modal-body">
                <div className="mb-0">
                  <label className="form-label">Role Name</label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Admin"
                  />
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
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* / End Edit Modal */}
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Role</h6>
              <p className="mb-3">Are you sure, you want to delete role?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.rolesPermissions} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
            {/* End modal body */}
          </div>
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* / End Delete Modal  */}
    </>
  );
};

export default RolesPermissionModal;
