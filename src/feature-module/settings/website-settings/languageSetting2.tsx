
import SettingsSidebar from '../settingsSidebar'
import { Link } from 'react-router'

const LanguageSetting2 = () => {
  return (
    <>
  {/* ========================
			Start Page Content
		========================= */}
  <div className="page-wrapper">
    {/* start row */}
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
                    New Language
                  </Link>
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-between mb-3 gap-2 flex-wrap">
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
                  <i className="isax isax-arrow-left me-1" />
                  Back to Translations
                </Link>
              </div>
              {/* Custom Data Table */}
              <div className="custom-datatable-filter table-responsive border rounded mb-3">
                <table className="table mb-0">
                  <thead className="table-light">
                    <tr>
                      <th>Module</th>
                      <th>Total</th>
                      <th>Done</th>
                      <th />
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <Link to="#">Inventory</Link>
                      </td>
                      <td>1620</td>
                      <td>1296</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to="#"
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
                            className="btn btn-outline-white rounded-circle btn-sm d-inline-flex align-items-center p-1 justify-content-center"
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
                        <Link to="#">Sales</Link>
                      </td>
                      <td>1620</td>
                      <td>972</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to="#"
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
                            className="btn btn-outline-white rounded-circle btn-sm d-inline-flex align-items-center p-1 justify-content-center"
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
                        <Link to="#">Purchases</Link>
                      </td>
                      <td>1620</td>
                      <td>810</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to="#"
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
                            className="btn btn-outline-white rounded-circle btn-sm d-inline-flex align-items-center p-1 justify-content-center"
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
                        <Link to="#">Finance &amp; Accounts</Link>
                      </td>
                      <td>1620</td>
                      <td>324</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            Web
                          </Link>
                          <Link
                            to="#"
                            className="btn btn-sm btn-outline-white me-2"
                          >
                            App
                          </Link>
                          <Link
                            to="#"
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
                            className="btn btn-outline-white rounded-circle btn-sm d-inline-flex align-items-center p-1 justify-content-center"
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
    {/* end row */}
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
</>

  )
}

export default LanguageSetting2