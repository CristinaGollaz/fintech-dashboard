
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import ImageWithBasePath from "../../core/imageWithBasePath";

const UnitsListModal = () => {
  return (
    <>
      {/* Start Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Unit</h4>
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
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div>
                  <label className="form-label">
                    Short Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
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
                  Add New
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
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Unit</h4>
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
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">
                    Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Liters"
                  />
                </div>
                <div>
                  <label className="form-label">
                    Short Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="l"
                  />
                </div>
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
              <h6 className="mb-1">Delete Unit</h6>
              <p className="mb-3">Are you sure, you want to delete unit?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.units} className="btn btn-primary">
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

export default UnitsListModal;
