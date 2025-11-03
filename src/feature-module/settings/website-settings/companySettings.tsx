import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SettingsSidebar from "../settingsSidebar";
import { city, country, state } from "../../../core/common/selectOption";
import CommonSelect from "../../../core/common/common-select/commonSelect";

const CompanySettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row justify-content-center mb-3">
            <div className="col-lg-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                <SettingsSidebar />
                {/* end col */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Company Settings</h6>
                  </div>
                  <form>
                    <div className="border-bottom mb-3">
                      <div className="card-title-head">
                        <h6 className="fs-16 fw-semibold mb-3 d-flex align-items-center">
                          <span className="fs-16 me-2 p-1 rounded bg-dark text-white d-inline-flex align-items-center justify-content-center">
                            <i className="isax isax-info-circle" />
                          </span>
                          General Information
                        </h6>
                      </div>
                      {/* start row */}
                      <div className="row">
                        <div className="col-xl-6 col-lg-6 col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Company Name{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-6 col-lg-6 col-md-4">
                          <div className="mb-3">
                            <label className="form-label">
                              Email Address{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input type="email" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Mobile Number{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Fax <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                    <div className="border-bottom mb-3 pb-3">
                      <div className="card-title-head">
                        <h6 className="fs-16 fw-semibold mb-3 d-flex align-items-center">
                          <span className="fs-16 me-2 p-1 rounded bg-dark text-white d-inline-flex align-items-center justify-content-center">
                            <i className="isax isax-image" />
                          </span>
                          Company Images
                        </h6>
                      </div>
                      {/* start row */}
                      <div className="row align-items-center pb-3 mb-3 border-bottom">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">Logo</h6>
                                <p className="fs-12">
                                  Upload Icon of your Company
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-light border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-1.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center pb-3 mb-3 border-bottom">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">
                                  Dark Logo
                                </h6>
                                <p className="fs-12">
                                  Upload Dark Logo of your company{" "}
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-dark border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-2.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center pb-3 mb-3 border-bottom">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">
                                  Mini Logo
                                </h6>
                                <p className="fs-12">
                                  Upload Logo of your company{" "}
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-light border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-1.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center pb-3 mb-3 border-bottom">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">
                                  Dark Mini Logo
                                </h6>
                                <p className="fs-12">
                                  Upload Dark Mini Logo of your company{" "}
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-dark border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-4.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center pb-3 mb-3 border-bottom">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">
                                  Favicon
                                </h6>
                                <p className="fs-12">
                                  Upload Logo of your company{" "}
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-light border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-3.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-xl-9">
                          <div className="row gy-3 align-items-center">
                            <div className="col-lg-6">
                              <div className="logo-info">
                                <h6 className="fs-14 fw-medium mb-1">
                                  Apple Icon
                                </h6>
                                <p className="fs-12">
                                  Upload Logo of your company{" "}
                                </p>
                              </div>
                            </div>
                            <div className="col-lg-6">
                              <div className="profile-pic-upload mb-0 justify-content-lg-end">
                                <div className="new-employee-field">
                                  <div className="mb-0">
                                    <div className="image-upload mb-1">
                                      <input type="file" />
                                      <div className="image-uploads">
                                        <h4>
                                          <i className="ti ti-upload me-1" />
                                          Change Photo
                                        </h4>
                                      </div>
                                    </div>
                                    <span className="fs-12">
                                      Recommended size is 250 px*100 px
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-xl-3">
                          <div className="new-logo ms-xl-auto bg-light border">
                            <ImageWithBasePath
                              src="assets/img/settings/company-setting-3.svg"
                              alt="Logo"
                            />
                            <Link
                              to="#"
                              className="logo-trash bg-white text-danger me-1 mt-1"
                            >
                              <i className="isax isax-trash" />
                            </Link>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                    <div className="company-address pb-2 mb-3 border-bottom">
                      <div className="card-title-head">
                        <h6 className="fs-16 fw-bold mb-3 d-flex align-items-center">
                          <span className="fs-16 me-2 p-1 rounded bg-dark text-white d-inline-flex align-items-center justify-content-center">
                            <i className="isax isax-map" />
                          </span>
                          Address Information
                        </h6>
                      </div>
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Address <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Country <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={country}
                              className="select"
                              defaultValue={country[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              State <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={state}
                              className="select"
                              defaultValue={state[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              City <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                              options={city}
                              className="select"
                              defaultValue={city[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Postal Code <span className="text-danger">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                    </div>
                    <div className="d-flex align-items-center justify-content-between settings-bottom-btn mt-0">
                      <button
                        type="button"
                        className="btn btn-outline-white me-2"
                      >
                        Cancel
                      </button>
                      <button type="button" className="btn btn-primary">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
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
        {/* End Content */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default CompanySettings;
