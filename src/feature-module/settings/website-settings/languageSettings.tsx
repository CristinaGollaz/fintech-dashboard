import { Link } from "react-router"
import SettingsSidebar from "../settingsSidebar"
import ImageWithBasePath from "../../../core/imageWithBasePath"
import { all_routes } from "../../router/all_routes"


const LanguageSettings = () => {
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
          <div className="row settings-wrapper d-flex">
            <SettingsSidebar/>
            {/* end col */}
            <div className="col-xl-9 col-lg-8">
              <div className="mb-3 pb-3 border-bottom d-flex align-items-center justify-content-between flex-wrap gap-3">
                <h6 className="fw-bold mb-0">Language</h6>
                <div className="d-flex align-items-center">
                  <div className="dropdown me-2">
                    <Link
                      to="#"
                      className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                      data-bs-toggle="dropdown"
                      data-bs-auto-close="outside"
                    >
                      <i className="isax isax-language-square me-1" />
                      Language
                    </Link>
                    <ul className="dropdown-menu dropdown-menu-lg p-2">
                      <li>
                        <label className="dropdown-item d-flex align-items-center rounded-1">
                          English
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center rounded-1">
                          German
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center rounded-1">
                          Arabic
                        </label>
                      </li>
                      <li>
                        <label className="dropdown-item d-flex align-items-center rounded-1">
                          French
                        </label>
                      </li>
                    </ul>
                  </div>
                  <Link
                    to="#"
                    className="btn btn-primary d-inline-flex align-items-center"
                  >
                    <i className="isax isax-add-circle5 me-1" />
                    Add New Language
                  </Link>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between mb-3 flex-wrap gap-2">
                <div className="d-flex my-xl-auto right-content align-items-center flex-wrap row-gap-3">
                  <div className="input-icon-start position-relative me-2">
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
                <Link
                  to="#"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                >
                  <i className="isax isax-import me-1" />
                  Import Sample
                </Link>
              </div>
              {/* Custom Data Table */}
              <div className="custom-datatable-filter table-nowrap table-responsive border rounded mb-3">
                <table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Language</th>
                      <th>Code</th>
                      <th>RTL</th>
                      <th>Default</th>
                      <th>Status</th>
                      <th />
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className=" me-2 flex-shrink-0"
                          >
                            <ImageWithBasePath
                              src="assets/img/flags/us.svg"
                              alt="img"
                              className="avatar avatar-xs rounded-circle"
                            />
                          </Link>
                          <Link to={all_routes.languageSettings2}>English</Link>
                        </div>
                      </td>
                      <td>en</td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white"
                          >
                            Admin
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="dropdown">
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex rounded-circle p-1 align-items-center justify-content-center btn-sm"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu dropdown-menu-end p-2">
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_testimonial"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#delete_testimonials"
                              >
                                <i className="isax isax-trash me-2" />
                                Delete
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="flex-shrink-0 me-2"
                          >
                            <ImageWithBasePath
                              src="assets/img/flags/de.svg"
                              alt="img"
                              className="avatar avatar-xs rounded-circle"
                            />
                          </Link>
                          <Link to={all_routes.languageSettings2}>German</Link>
                        </div>
                      </td>
                      <td>de</td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white"
                          >
                            Admin
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="dropdown">
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex rounded-circle p-1 align-items-center justify-content-center btn-sm"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu dropdown-menu-end p-2">
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_testimonial"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#delete_testimonials"
                              >
                                <i className="isax isax-trash me-2" />
                                Delete
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="flex-shrink-0 me-2"
                          >
                            <ImageWithBasePath
                              src="assets/img/flags/ae.svg"
                              alt="img"
                              className="avatar avatar-xs rounded-circle"
                            />
                          </Link>
                          <Link to={all_routes.languageSettings2}>Arabic</Link>
                        </div>
                      </td>
                      <td>ar</td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white"
                          >
                            Admin
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="dropdown">
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex rounded-circle p-1 align-items-center justify-content-center btn-sm"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu dropdown-menu-end p-2">
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_testimonial"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#delete_testimonials"
                              >
                                <i className="isax isax-trash me-2" />
                                Delete
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="flex-shrink-0 me-2"
                          >
                            <ImageWithBasePath
                              src="assets/img/flags/fr.svg"
                              alt="img"
                              className="avatar avatar-xs rounded-circle"
                            />
                          </Link>
                          <Link to={all_routes.languageSettings2}>French</Link>
                        </div>
                      </td>
                      <td>fr</td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                          />
                        </div>
                      </td>
                      <td>
                        <div className="form-check form-check-sm form-switch">
                          <input
                            className="form-check-input form-label"
                            type="checkbox"
                            role="switch"
                            defaultChecked
                          />
                        </div>
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to={all_routes.languageSettings2}
                            className="btn btn-sm btn-outline-white"
                          >
                            Admin
                          </Link>
                        </div>
                      </td>
                      <td>
                        <div className="dropdown">
                          <Link
                            to="#"
                            className="btn btn-outline-white d-inline-flex rounded-circle p-1 align-items-center justify-content-center btn-sm"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <i className="isax isax-more" />
                          </Link>
                          <ul className="dropdown-menu dropdown-menu-end p-2">
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#edit_testimonial"
                              >
                                <i className="isax isax-edit me-2" />
                                Edit
                              </Link>
                            </li>
                            <li>
                              <Link
                                className="dropdown-item rounded-1"
                                to="#"
                                data-bs-toggle="modal"
                                data-bs-target="#delete_testimonials"
                              >
                                <i className="isax isax-trash me-2" />
                                Delete
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {/* Custom Data Table */}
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
</>

  )
}

export default LanguageSettings