
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { all_routes } from "../../router/all_routes";

const SystemBackup = () => {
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
                      <h6 className="mb-0">System Backup</h6>
                    </div>
                    {/* start row */}
                    <div className="row justify-content-between align-items-center pb-1">
                      <div className="col-md-5 mb-3">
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
                      {/* end col */}
                      <div className="col-md-7 text-end mb-3">
                        <Link
                          to="#"
                          className="btn btn-primary d-inline-flex align-items-center"
                          data-bs-toggle="modal"
                          data-bs-target="#generate_modal"
                        >
                          <i className="isax isax-folder-connection5 me-1" />
                          Generate Backup
                        </Link>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    {/* Table List */}
                    <div className="table-responsive table-nowrap">
                      <table className="table border">
                        <thead className="table-light">
                          <tr>
                            <th className="no-sort">Template Name</th>
                            <th className="no-sort">Created On</th>
                            <th />
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td>
                              <p className="text-dark">
                                customer_data_backup_2025.txt
                              </p>
                            </td>
                            <td>22 Feb 2025</td>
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
                              <p className="text-dark">
                                invoice_records_backup_2024.txt
                              </p>
                            </td>
                            <td>07 Feb 2025</td>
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
                              <p className="text-dark">
                                sales_transactions_2024.txt
                              </p>
                            </td>
                            <td>30 Jan 2025</td>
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
                              <p className="text-dark">
                                payment_transactions_2024
                              </p>
                            </td>
                            <td>02 Jan 2025</td>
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
                {/* end col */}
              </div>
              {/* end row */}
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
      {/* Add Modal Start */}
      <div className="modal fade" id="generate_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <i className="isax isax-folder-24 fs-48 text-primary fw-normal" />
              </div>
              <h6 className="mb-1">Generate Backup</h6>
              <p className="mb-3">
                Are you sure you want to generate database backup?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.systemBackup} className="btn btn-primary">
                  Generate
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Add Modal End */}
      {/* Delete Modal Start */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete System Backup</h6>
              <p className="mb-3">
                Are you sure, you want to delete System Backup?
              </p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to={all_routes.systemBackup} className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Delete Modal End */}
    </>
  );
};

export default SystemBackup;
