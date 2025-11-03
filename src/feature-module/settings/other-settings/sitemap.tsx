
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const Sitemap = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-12 mx-auto">
              {/* start row */}
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div>
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Sitemap</h6>
                    </div>
                    <div className="mb-3">
                      {/* Table Search */}
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-3">
                          <div className="input-icon-start position-relative me-2 mb-3">
                            <span className="input-icon-addon">
                              <i className="isax isax-search-normal" />
                            </span>
                            <input
                              type="text"
                              className="form-control form-control-sm bg-white"
                              placeholder="Search"
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-9">
                          <div className="d-flex justify-content-end align-items-center flex-wrap gap-2 mb-3">
                            <div>
                              <Link
                                to="#"
                                className="btn btn-primary d-flex align-items-center"
                                data-bs-toggle="modal"
                                data-bs-target="#add_modal"
                              >
                                <i className="isax isax-add-circle5 me-1" />
                                Generate Sitemap
                              </Link>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* /Table Search */}
                      {/* Table List */}
                      <div className="table-responsive table-nowrap">
                        <table className="table border">
                          <thead className="table-light">
                            <tr>
                              <th>URL</th>
                              <th>File Name</th>
                              <th className="no-sort" />
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <h6 className="fs-14 fw-normal">
                                  https://localhost/Kanakku
                                </h6>
                              </td>
                              <td>sitemap18725604.xml</td>
                              <td className="action-item">
                                <Link
                                  to="#"
                                  data-bs-toggle="dropdown"
                                >
                                  <i className="isax isax-more" />
                                </Link>
                                <ul className="dropdown-menu">
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#edit_modal"
                                    >
                                      <i className="isax isax-edit me-2" />
                                      Edit
                                    </Link>
                                  </li>
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#delete_modal"
                                    >
                                      <i className="isax isax-trash me-2" />
                                      Delete
                                    </Link>
                                  </li>
                                </ul>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      {/* /Table List */}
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
        {/* End Content */}
        {/* Start Footer */}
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
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
      {/* Start Add Modal  */}
      <div id="add_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h4 className="modal-title">Add Sitemap</h4>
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
                {/* start row */}
                <div className="row">
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Sitemap URL <span className="text-danger">*</span>
                      </label>
                      <input type="text" className="form-control" />
                    </div>
                  </div>
                  {/* end col */}
                </div>
                {/* end row */}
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
          {/* End modal content*/}
        </div>
        {/* End modal dialog*/}
      </div>
      {/* / End  Add Modal */}
      {/* Start Edit Modal  */}
      <div id="edit_modal" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            {/* Start modal header */}
            <div className="modal-header">
              <h4 className="modal-title">Edit Sitemap</h4>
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
                <div className="row">
                  <div className="col-md-12">
                    <div>
                      <label className="form-label">
                        Sitemap URL <span className="text-danger">*</span>
                      </label>
                      <input
                        type="text"
                        defaultValue="https://localhost/Kanakku"
                        className="form-control"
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
              <h6 className="mb-1">Delete Sitemap</h6>
              <p className="mb-3">Are you sure, you want to delete Sitemap?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.sitemap} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
            {/* End modal body */}
          </div>
          {/* End modal content */}
        </div>
        {/* End modal dialog */}
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default Sitemap;
