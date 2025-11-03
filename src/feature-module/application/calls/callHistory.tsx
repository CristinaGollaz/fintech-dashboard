import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import PredefinedDateRanges from "../../../core/common/datePicker";

const CallHistory = () => {
  return (
    <>
      {/* ========================
        Start Page Content
      ========================= */}
      <div className="page-wrapper">
        <div className="content content-two">
          <div>
            <div className="d-flex align-items-center justify-content-between flex-wrap row-gap-3 mb-3">
              <h5>Call History List</h5>
              <div className="d-flex my-xl-auto right-content align-items-center flex-wrap row-gap-2 table-header">
                <div
                  id="reportrange"
                  className="reportrange-picker d-flex align-items-center me-2"
                >
                  <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                  <PredefinedDateRanges/>
                </div>
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                  >
                    Sort By : Last 7 Days
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu-end p-3">
                    <li>
                      <Link to="#" className="dropdown-item rounded-1">
                        Recently Added
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item rounded-1">
                        Ascending
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item rounded-1">
                        Desending
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item rounded-1">
                        Last Month
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item rounded-1">
                        Last 7 Days
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Table List Start */}
            <div className="table-responsive border rounded">
              <table className="table">
                <thead className="thead-light">
                  <tr>
                    <th className="no-sort">
                      <div className="form-check form-check-md">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="select-all"
                        />
                      </div>
                    </th>
                    <th className="fw-medium fs-14">Name</th>
                    <th className="fw-medium fs-14">Phone</th>
                    <th className="fw-medium fs-14">Call Type</th>
                    <th className="fw-medium fs-14">Duration</th>
                    <th className="fw-medium fs-14">Date &amp; Time</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-01.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Anthony Lewis
                            </Link>
                          </p>
                          <span className="fs-12">anthony@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(123) 4567 890</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-incoming text-success me-2" />
                        Incoming
                      </div>
                    </td>
                    <td>00.25</td>
                    <td>14 Jan 2024, 04:27 AM </td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-09.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Brian Villalobos
                            </Link>
                          </p>
                          <span className="fs-12">brian@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(179) 7382 829</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-outgoing text-success me-2" />
                        Outgoing
                      </div>
                    </td>
                    <td>00.10</td>
                    <td>21 Jan 2024, 03:19 AM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-02.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Harvey Smith
                            </Link>
                          </p>
                          <span className="fs-12">harvey@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(184) 2719 738</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-video text-success me-2" />
                        Incoming
                      </div>
                    </td>
                    <td>00.40</td>
                    <td>20 Feb 2024, 12:15 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-03.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              peral@example.com
                            </Link>
                          </p>
                          <span className="fs-12">peral@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(193) 7839 748</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-x text-danger me-2" />
                        Missed Call
                      </div>
                    </td>
                    <td>00.00</td>
                    <td>15 Mar 2024, 12:11 AM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-10.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Doglas Martini
                            </Link>
                          </p>
                          <span className="fs-12">martniwr@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(183) 9302 890</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-video text-success me-2" />
                        Outgoing
                      </div>
                    </td>
                    <td>00.35</td>
                    <td>12 Apr 2024, 05:48 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-04.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Linda Ray
                            </Link>
                          </p>
                          <span className="fs-12">ray456@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(120) 3728 039</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-incoming text-success me-2" />
                        Incomiing
                      </div>
                    </td>
                    <td>01.40</td>
                    <td>20 Apr 2024, 06:11 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-05.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Elliot Murray
                            </Link>
                          </p>
                          <span className="fs-12">murray@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(102) 8480 832</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-video text-danger me-2" />
                        Missed call
                      </div>
                    </td>
                    <td>00.00</td>
                    <td>06 Jul 2024, 07:15 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-06.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Rebecca Smtih
                            </Link>
                          </p>
                          <span className="fs-12">smtih@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(162) 8920 713</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-outgoing text-success me-2" />
                        Outgoing
                      </div>
                    </td>
                    <td>00.45</td>
                    <td>02 Sep 2024, 09:21 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-07.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Connie Waters
                            </Link>
                          </p>
                          <span className="fs-12">connie@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(189) 0920 723</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-incoming text-success me-2" />
                        Incoming
                      </div>
                    </td>
                    <td>00.50</td>
                    <td>15 Nov 2024, 12:44 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <div className="form-check form-check-md">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </td>
                    <td>
                      <div className="d-flex align-items-center">
                        <Link
                          to="#"
                          className="avatar avatar-md"
                          data-bs-toggle="modal"
                          data-bs-target="#view_details"
                        >
                          <ImageWithBasePath
                            src="assets/img/users/user-08.jpg"
                            className="img-fluid rounded-circle"
                            alt="img"
                          />
                        </Link>
                        <div className="ms-2">
                          <p className="text-dark fw-medium mb-0">
                            <Link
                              to="#"
                              data-bs-toggle="modal"
                              data-bs-target="#view_details"
                            >
                              Lori Broaddus
                            </Link>
                          </p>
                          <span className="fs-12">broaddus@example.com</span>
                        </div>
                      </div>
                    </td>
                    <td>(168) 8392 823</td>
                    <td>
                      <div className="d-inline-flex align-items-center">
                        <i className="ti ti-phone-x text-danger me-2" />
                        Missed call
                      </div>
                    </td>
                    <td>00.00</td>
                    <td>10 Dec 2024, 11:23 PM</td>
                    <td>
                      <div className="action-icon d-inline-flex align-items-center">
                        <Link
                          to="#"
                          className="me-2 p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#call_history"
                        >
                          <i className="ti ti-eye" />
                        </Link>
                        <Link
                          to="#"
                          className="p-1 rounded-circle d-flex"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="ti ti-trash" />
                        </Link>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {/* Table List End */}
          </div>
        </div>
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
    </>
  );
};

export default CallHistory;
