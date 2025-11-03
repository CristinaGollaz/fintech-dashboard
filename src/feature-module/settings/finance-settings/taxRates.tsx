import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";
import TagInput from "../../../core/common/Taginput";

const TaxRates = () => {

  const [tags, setTags] = useState<string[]>(['CGST', 'SGST']);
        
      const handleTagsChange = (newTags: string[]) => {
          setTags(newTags);
      };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Tax Rates</h6>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <h6 className="fs-16 fw-semibold mb-0">Tax Rates</h6>
                    </div>
                    <form>
                      <div className="mb-3">
                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <div className="input-icon-start position-relative">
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
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#add_tax_rates"
                              className="btn btn-primary d-flex align-items-center"
                            >
                              <i className="isax isax-add-circle5 me-2" />
                              New Tax Rate
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="table-responsive table-nowrap pb-3 border-bottom">
                        <table className="table border mb-0">
                          <thead className="table-light">
                            <tr>
                              <th className="no-sort">Name</th>
                              <th>Tax Rate</th>
                              <th>Created On</th>
                              <th>Status</th>
                              <th className="no-sort" />
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <Link to="#" className="text-dark">
                                  VAT
                                </Link>
                              </td>
                              <td>10%</td>
                              <td>22 Feb 2025</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td className="action-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                  <i className="isax isax-more" />
                                </Link>
                                <ul className="dropdown-menu">
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#edit_tax_rates"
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
                                      data-bs-target="#delete_tax_rates"
                                    >
                                      <i className="isax isax-trash me-2" />
                                      Delete
                                    </Link>
                                  </li>
                                </ul>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <Link to="#" className="text-dark">
                                  CGST
                                </Link>
                              </td>
                              <td>08%</td>
                              <td>07 Feb 2025</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td className="action-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                  <i className="isax isax-more" />
                                </Link>
                                <ul className="dropdown-menu">
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#edit_tax_rates"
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
                                      data-bs-target="#delete_tax_rates"
                                    >
                                      <i className="isax isax-trash me-2" />
                                      Delete
                                    </Link>
                                  </li>
                                </ul>
                              </td>
                            </tr>
                            <tr>
                              <td>
                                <Link to="#" className="text-dark">
                                  SGST
                                </Link>
                              </td>
                              <td>10%</td>
                              <td>17 Jan 2025</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td className="action-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                  <i className="isax isax-more" />
                                </Link>
                                <ul className="dropdown-menu">
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#edit_tax_rates"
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
                                      data-bs-target="#delete_tax_rates"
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
                      <div className="d-flex align-items-center mb-3 mt-4">
                        <h6 className="fs-16 fw-semibold mb-0">Tax Group</h6>
                      </div>
                      <div className="mb-3">
                        <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <div className="input-icon-start position-relative">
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
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#add_tax_group"
                              className="btn btn-primary d-flex align-items-center"
                            >
                              <i className="isax isax-add-circle5 me-2" />
                              New Tax Group
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="table-responsive table-nowrap">
                        <table className="table border mb-0">
                          <thead className="table-light">
                            <tr>
                              <th className="no-sort">Name</th>
                              <th>Tax Rate</th>
                              <th>Created On</th>
                              <th>Status</th>
                              <th className="no-sort" />
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <Link to="#" className="text-dark">
                                  GST
                                </Link>
                              </td>
                              <td>18%</td>
                              <td>19 Feb 2025</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    defaultChecked
                                  />
                                </div>
                              </td>
                              <td className="action-item">
                                <Link to="#" data-bs-toggle="dropdown">
                                  <i className="isax isax-more" />
                                </Link>
                                <ul className="dropdown-menu">
                                  <li>
                                    <Link
                                      to="#"
                                      className="dropdown-item d-flex align-items-center"
                                      data-bs-toggle="modal"
                                      data-bs-target="#edit_tax_group"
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
                                      data-bs-target="#delete_tax_group"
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
                    </form>
                  </div>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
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
      {/* Add Modal Start */}
      <div id="add_tax_rates" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Tax Rate</h4>
              <button
                type="button"
                className="btn-close custom-btn-close btn-close-modal"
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
                    Tax Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Tax Rate (%) <span className="text-danger">*</span>
                  </label>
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
      <div id="edit_tax_rates" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Tax Rate</h4>
              <button
                type="button"
                className="btn-close custom-btn-close btn-close-modal"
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
                    Tax Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="VAT"
                  />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Tax Rate (%) <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue={10}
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
      {/* Add Modal Start */}
      <div id="add_tax_group" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Tax Group</h4>
              <button
                type="button"
                className="btn-close custom-btn-close btn-close-modal"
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
                    Tax Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Sub Taxes <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" /> Enter value
                  separated by comma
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
      <div id="edit_tax_group" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Tax Group</h4>
              <button
                type="button"
                className="btn-close custom-btn-close btn-close-modal"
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
                    Tax Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="GST"
                  />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    Sub Taxes <span className="text-danger">*</span>
                  </label>
                  <TagInput initialTags={tags} onTagsChange={handleTagsChange} />
                  <p className="mb-0 mt-1">Enter value separated by comma</p>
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
      <div className="modal fade" id="delete_tax_rates">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/delete.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Delete Tax Rate</h6>
              <p className="mb-3">Are you sure, you want to delete tax rate?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.taxRates} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal  End */}
      {/* Delete Modal Start */}
      <div className="modal fade" id="delete_tax_group">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath
                  src="assets/img/icons/delete.svg"
                  alt="img"
                />
              </div>
              <h6 className="mb-1">Delete Tax Group</h6>
              <p className="mb-3">
                Are you sure, you want to delete tax group?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.taxRates} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal  End */}
    </>
  );
};

export default TaxRates;
