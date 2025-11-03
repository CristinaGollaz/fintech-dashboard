
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const CategoryListModal = () => {
  return (
    <>
      {/* Add Modal Start */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Category</h4>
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
                  <span className="text-gray-9 fw-bold mb-2 d-flex">Image</span>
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
                <div className="mb-3">
                  <label className="form-label">
                    Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div>
                  <label className="form-label">Slug</label>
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
                  Add New
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {/* Add Modal End */}
      {/* Edit Modal Start */}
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
                  <span className="text-gray-9 fw-bold mb-2 d-flex">Image</span>
                  <div className="d-flex align-items-center">
                    <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                      <div className="position-relative d-flex align-items-center">
                        <ImageWithBasePath
                          src="assets/img/products/product-05.jpg"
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
                <div className="mb-3">
                  <label className="form-label">
                    Name<span className="text-danger ms-1">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Shoes"
                  />
                </div>
                <div>
                  <label className="form-label">Slug</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Shoes"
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
        </div>
      </div>
      {/* Edit Modal End */}
      {/* Delete Modal Start */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Category</h6>
              <p className="mb-3">Are you sure, you want to delete category?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.category} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal End  */}
    </>
  );
};

export default CategoryListModal;
