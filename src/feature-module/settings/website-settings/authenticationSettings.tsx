import { Link } from "react-router"
import ImageWithBasePath from "../../../core/imageWithBasePath"
import SettingsSidebar from "../settingsSidebar"
import { all_routes } from "../../router/all_routes"


const AuthenticationSettings = () => {
  return (
    <>
  {/* ========================
			Start Page Content
		========================= */}
  <div className="page-wrapper">
    {/* Start Content */}
    <div className="content">
      {/* start row*/}
      <div className="row justify-content-center">
        <div className="col-lg-12">
          {/* start row */}
          <div className=" row settings-wrapper d-flex">
            {/* Start setteing sidebar */}
           <SettingsSidebar/>
            {/* end col */}
            {/* End setteing sidebar */}
            <div className="col-xl-9 col-lg-8">
              <div className="mb-3 pb-3 border-bottom">
                <h6 className="fw-bold mb-0">Authentication</h6>
              </div>
              {/* start row */}
              <div className="row">
                <div className="col-md-6">
                  <div className="card shadow-none">
                    <div className="card-body">
                      <div className="d-flex align-items-center border-0 mb-3 pb-0">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                            <ImageWithBasePath src="assets/img/icons/google.svg" alt="Img" />
                          </span>
                          <p className="fw-medium text-gray-9">Google</p>
                        </div>
                      </div>
                      <p className="text-truncate line-clamb-2">
                        Streamline your access using your Google account for
                        secure and efficient login to your account.
                      </p>
                    </div>
                    {/* end card body */}
                    <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                      <div className="d-flex align-items-center">
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                          to="#"
                        >
                          <i
                            className="isax isax-trash"
                            data-bs-toggle="modal"
                            data-bs-target="#delete_modal"
                          />
                        </Link>
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#google_login"
                        >
                          <i className="isax isax-setting-2" />
                        </Link>
                      </div>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          defaultChecked
                        />
                      </div>
                    </div>
                    {/* end card footer */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6">
                  <div className="card shadow-none">
                    <div className="card-body">
                      <div className="d-flex align-items-center border-0 mb-3 pb-0">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                            <ImageWithBasePath
                              src="assets/img/icons/facebook.svg"
                              alt="Img"
                            />
                          </span>
                          <p className="fw-medium text-gray-9">Facebook</p>
                        </div>
                      </div>
                      <p className="text-truncate line-clamb-2">
                        Quickly log in or register using your Facebook account,
                        easy to manage operations.
                      </p>
                    </div>
                    {/* end card body */}
                    <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                      <div className="d-flex align-items-center">
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                          to="#"
                        >
                          <i
                            className="isax isax-trash"
                            data-bs-toggle="modal"
                            data-bs-target="#delete_modal"
                          />
                        </Link>
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#facebook_login"
                        >
                          <i className="isax isax-setting-2" />
                        </Link>
                      </div>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          defaultChecked
                        />
                      </div>
                    </div>
                    {/* end card footer */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6">
                  <div className="card shadow-none">
                    <div className="card-body">
                      <div className="d-flex align-items-center border-0 mb-3 pb-0">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                            <ImageWithBasePath src="assets/img/icons/apple.svg" alt="Img" />
                          </span>
                          <p className="fw-medium text-gray-9">Apple</p>
                        </div>
                      </div>
                      <p className="text-truncate line-clamb-2">
                        Allows users to sign in using their Apple ID, offering
                        secure and privacy-focused access to account.
                      </p>
                    </div>
                    {/* end card body */}
                    <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                      <div className="d-flex align-items-center">
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                          to="#"
                        >
                          <i
                            className="isax isax-trash"
                            data-bs-toggle="modal"
                            data-bs-target="#delete_modal"
                          />
                        </Link>
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#apple_login"
                        >
                          <i className="isax isax-setting-2" />
                        </Link>
                      </div>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          defaultChecked
                        />
                      </div>
                    </div>
                    {/* end card footer */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-md-6">
                  <div className="card shadow-none">
                    <div className="card-body">
                      <div className="d-flex align-items-center border-0 mb-3 pb-0">
                        <div className="d-flex align-items-center">
                          <span className="avatar avatar-lg p-2 bg-light rounded flex-shrink-0 me-2">
                            <ImageWithBasePath src="assets/img/icons/sso.svg" alt="Img" />
                          </span>
                          <p className="fw-medium text-gray-9">SSO</p>
                        </div>
                      </div>
                      <p className="text-truncate line-clamb-2">
                        Enables users to access multiple applications or systems
                        with one set of login credentials
                      </p>
                    </div>
                    {/* end card body */}
                    <div className="card-footer bg-light d-flex align-items-center justify-content-between ">
                      <div className="d-flex align-items-center">
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1 me-2"
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#delete_modal"
                        >
                          <i className="isax isax-trash" />
                        </Link>
                        <Link
                          className="btn btn-sm btn-dark rounded-2 d-inline-flex align-items-center justify-content-center p-1"
                          to="#"
                          data-bs-toggle="modal"
                          data-bs-target="#sso_login"
                        >
                          <i className="isax isax-setting-2" />
                        </Link>
                      </div>
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input m-0"
                          type="checkbox"
                          defaultChecked
                        />
                      </div>
                    </div>
                    {/* end card footer */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* end col */}
      </div>
      {/* end row*/}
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
  {/* Start Google Login Settings */}
  <div className="modal fade" id="google_login">
    <div className="modal-dialog modal-dialog-centered modal-md">
      <div className="modal-content">
        <div className="modal-header">
          <h6 className="mb-0">Google Login Settings</h6>
          <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label">
              Client ID<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">
              Client Secret Key<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-0">
            <label className="form-label">
              Login Redirect URL<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="modal-footer justify-content-between align-items-center">
          <Link
            to="#"
            className="btn btn-outline-white me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </Link>
          <Link to="#" className="btn btn-primary">
            Submit
          </Link>
        </div>
      </div>
    </div>
  </div>
  {/* End Google Login Settings */}
  {/* Start Facebook Login Settings */}
  <div className="modal fade" id="facebook_login">
    <div className="modal-dialog modal-dialog-centered modal-md">
      <div className="modal-content">
        <div className="modal-header">
          <h6 className="mb-0">Facebook Login Settings</h6>
          <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label">
              API ID<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">
              API Secret Key<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-0">
            <label className="form-label">
              Login Redirect URL<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="modal-footer justify-content-between align-items-center">
          <Link
            to="#"
            className="btn btn-outline-white me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </Link>
          <Link to="#" className="btn btn-primary">
            Submit
          </Link>
        </div>
      </div>
    </div>
  </div>
  {/* End Facebook Login Settings */}
  {/* Start Apple Login Settings */}
  <div className="modal fade" id="apple_login">
    <div className="modal-dialog modal-dialog-centered modal-md">
      <div className="modal-content">
        <div className="modal-header">
          <h6 className="mb-0">Apple Login Settings</h6>
          <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label">
              Client ID<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">
              Client Secret Key<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-0">
            <label className="form-label">
              Login Redirect URL<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="modal-footer justify-content-between align-items-center">
          <Link
            to="#"
            className="btn btn-outline-white me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </Link>
          <Link to="#" className="btn btn-primary">
            Submit
          </Link>
        </div>
      </div>
    </div>
  </div>
  {/* End Apple Login Settings */}
  {/* Start Sso Login Settings */}
  <div className="modal fade" id="sso_login">
    <div className="modal-dialog modal-dialog-centered modal-md">
      <div className="modal-content">
        <div className="modal-header">
          <h6 className="mb-0">SSO Login Settings</h6>
          <button
            type="button"
            className="btn-close btn-close-modal custom-btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          >
            <i className="fa-solid fa-x" />
          </button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label className="form-label">
              Client ID<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label">
              Client Secret Key<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
          <div className="mb-0">
            <label className="form-label">
              Login Redirect URL<span className="text-danger ms-1">*</span>
            </label>
            <input type="text" className="form-control" />
          </div>
        </div>
        <div className="modal-footer justify-content-between align-items-center">
          <Link
            to="#"
            className="btn btn-outline-white me-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </Link>
          <Link to="#" className="btn btn-primary">
            Submit
          </Link>
        </div>
      </div>
    </div>
  </div>
  {/* End Sso Login Settings */}
  {/* Start Delete Modal  */}
  <div className="modal fade" id="delete_modal">
    <div className="modal-dialog modal-dialog-centered modal-sm">
      <div className="modal-content">
        <div className="modal-body text-center">
          <div className="mb-3">
            <ImageWithBasePath src="assets/img/icons/delete.svg" alt="img" />
          </div>
          <h6 className="mb-1">Delete</h6>
          <p className="mb-3">Are you sure, you want to delete?</p>
          <div className="d-flex justify-content-center">
            <Link
              to="#"
              className="btn btn-outline-white me-3"
              data-bs-dismiss="modal"
            >
              Cancel
            </Link>
            <Link to={all_routes.authenticationSettings} className="btn btn-primary">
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

  )
}

export default AuthenticationSettings