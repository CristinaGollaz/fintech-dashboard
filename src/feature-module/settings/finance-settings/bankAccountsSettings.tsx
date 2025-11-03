
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const BankAccountsSettings = () => {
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
              <div className=" row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Bank Accounts</h6>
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
                              data-bs-target="#add_bank_settings"
                              className="btn btn-primary d-flex align-items-center"
                            >
                              <i className="isax isax-add-circle5 me-2" />
                              New Bank Account
                            </Link>
                          </div>
                        </div>
                      </div>
                      <div className="table-responsive table-nowrap">
                        <table className="table border">
                          <thead className="table-light">
                            <tr>
                              <th className="no-sort">Name</th>
                              <th>Bank</th>
                              <th>Branch</th>
                              <th>Account Number</th>
                              <th>ABA Number</th>
                              <th>Status</th>
                              <th className="no-sort" />
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td>
                                <Link
                                  to="#"
                                  className="text-dark"
                                >
                                  Andrew Simons
                                </Link>
                              </td>
                              <td>JPM</td>
                              <td>New York</td>
                              <td>**** **** 1832</td>
                              <td>021000021</td>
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
                                      data-bs-target="#edit_bank_settings"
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
                            <tr>
                              <td>
                                <Link
                                  to="#"
                                  className="text-dark"
                                >
                                  David Steiger
                                </Link>
                              </td>
                              <td>BofA</td>
                              <td>Los Angeles</td>
                              <td>**** **** 1596</td>
                              <td>121000358</td>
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
                                      data-bs-target="#edit_bank_settings"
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
                            <tr>
                              <td>
                                <Link
                                  to="#"
                                  className="text-dark"
                                >
                                  Darin Mabry
                                </Link>
                              </td>
                              <td>WFB</td>
                              <td>Charlotte</td>
                              <td>**** **** 1982</td>
                              <td>121000248</td>
                              <td>
                                <div className="form-check form-switch">
                                  <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                  />
                                </div>
                              </td>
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
                                      data-bs-target="#edit_bank_settings"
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
                            <tr>
                              <td>
                                <Link
                                  to="#"
                                  className="text-dark"
                                >
                                  Mark Neiman
                                </Link>
                              </td>
                              <td>USB</td>
                              <td>Chicago</td>
                              <td>**** **** 1645</td>
                              <td>123000220</td>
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
                                      data-bs-target="#edit_bank_settings"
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
                    </form>
                  </div>
                </div>
                {/* end col */}
              </div>
            </div>
            {/* end col */}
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
      {/* Start Add Modal  */}
      <div id="add_bank_settings" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Add Bank Account</h4>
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
                    Bank Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Account Number <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Account Holder Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Branch Name <span className="text-danger">*</span>
                  </label>
                  <input type="text" className="form-control" />
                </div>
                <div className="mb-0">
                  <label className="form-label">
                    ABA Number <span className="text-danger">*</span>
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
      {/* End Add Modal */}
      {/* Start Edit Modal  */}
      <div id="edit_bank_settings" className="modal fade">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h4 className="modal-title">Edit Bank Account</h4>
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
                    Bank Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="JPM"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Account Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="9471 8424 1832"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Account Holder Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="Andrew Simons"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    Branch Name <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="New York"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">
                    ABA Number <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    defaultValue="021000021"
                  />
                </div>
                <div>
                  <div className="d-flex align-items-center justify-content-between">
                    <label className="form-label">Status</label>
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        defaultChecked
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
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Bank Account</h6>
              <p className="mb-3">
                Are you sure, you want to delete bank account?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link
                  to={all_routes.bankAccountsSettings}
                  className="btn btn-primary"
                >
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

export default BankAccountsSettings;
