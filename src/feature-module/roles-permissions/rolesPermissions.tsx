
import { Link } from "react-router";
import RolesPermissionModal from "./rolesPermissionModal";
import { all_routes } from "../router/all_routes";

const RolesPermissions = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content content-two">
          {/* Start Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Roles &amp; Permission</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="dropdown me-1">
                <Link
                  to="#"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as Excel
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <Link
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_modal"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Role
                </Link>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          {/* Table Search */}
          {/* start row */}
          <div className="row">
            <div className="col-md-3">
              <div className="input-group mb-3">
                <span className="input-group-text bg-white border-end-0">
                  <i className="isax isax-search-normal fs-12" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0 ps-0 bg-white"
                  placeholder="Search"
                />
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
          {/* /Table Search */}
          {/* Table List */}
          <div className="table-responsive table-nowrap">
            <table className="table border mb-0">
              <thead className="table-light">
                <tr>
                  <th>Role</th>
                  <th>Create On</th>
                  <th className="no-sort" />
                  <th className="no-sort" />
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="bg-light">
                    <span className="text-gray-3">Admin</span>
                  </td>
                  <td className="bg-light">
                    <span className="text-gray-3">22 Feb 2025</span>
                  </td>
                  <td className="bg-light" />
                  <td className="bg-light" />
                </tr>
                <tr>
                  <td>Customer</td>
                  <td>07 Feb 2025</td>
                  <td>
                    <Link
                      to={all_routes.permission}
                      className="btn btn-outline-white d-inline-flex align-items-center"
                    >
                      <i className="isax isax-shield-tick me-1" /> Permissions
                    </Link>
                  </td>
                  <td className="action-item">
                    <Link to="#" data-bs-toggle="dropdown">
                      <i className="fa-solid fa-ellipsis-vertical" />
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
                <tr>
                  <td>Shop Owner</td>
                  <td>30 Jan 2025</td>
                  <td>
                    <Link
                      to={all_routes.permission}
                      className="btn btn-outline-white d-inline-flex align-items-center"
                    >
                      <i className="isax isax-shield-tick me-1" /> Permissions
                    </Link>
                  </td>
                  <td className="action-item">
                    <Link to="#" data-bs-toggle="dropdown">
                      <i className="fa-solid fa-ellipsis-vertical" />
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
                <tr>
                  <td>Receptionist</td>
                  <td>04 Jan 2025</td>
                  <td>
                    <Link
                      to={all_routes.permission}
                      className="btn btn-outline-white d-inline-flex align-items-center"
                    >
                      <i className="isax isax-shield-tick me-1" /> Permissions
                    </Link>
                  </td>
                  <td className="action-item">
                    <Link to="#" data-bs-toggle="dropdown">
                      <i className="fa-solid fa-ellipsis-vertical" />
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
        {/* End Container */}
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
        {/* / End Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}

      <RolesPermissionModal />
    </>
  );
};

export default RolesPermissions;
