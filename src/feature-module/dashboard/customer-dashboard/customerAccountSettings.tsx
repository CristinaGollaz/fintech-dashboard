import { DatePicker } from "antd";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import {
  city,
  country,
  gender,
  state,
} from "../../../core/common/selectOption";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { Link } from "react-router";
import { all_routes } from "../../router/all_routes";

const CustomerAccountSettings = () => {
  const getModalContainer = () => {
    const modalElement = document.getElementById("modal-datepicker");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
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
            <div className="col-xl-11">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                <div className="col-xxl-3 col-lg-4">
                  <div className="card settings-card">
                    <div className="card-header">
                      <h6 className="mb-0">Settings</h6>
                    </div>
                    <div className="card-body">
                      <div className="sidebars settings-sidebar">
                        <div className="sidebar-inner">
                          <div className="sidebar-menu p-0">
                            <ul>
                              <li>
                                <Link
                                  to={all_routes.customerAccountSettings}
                                  className="active fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-user-octagon fs-18 me-1" />
                                  Account Settings
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerSecuritySettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-security-safe fs-18 me-1" />
                                  Security
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerPlansSettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-transaction-minus fs-18 me-1" />
                                  Plans &amp; Billings
                                </Link>
                              </li>
                              <li>
                                <Link
                                  to={all_routes.customerNotificationSettings}
                                  className="fs-14 fw-medium d-flex align-items-center"
                                >
                                  <i className="isax isax-notification fs-18 me-1" />
                                  Notifications
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* end card body */}
                  </div>
                  {/* end card */}
                </div>
                {/* end col */}
                <div className="col-xxl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Account Settings</h6>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <span className="bg-dark avatar avatar-sm me-2 flex-shrink-0">
                        <i className="isax isax-info-circle fs-14" />
                      </span>
                      <h6 className="fs-16 fw-semibold mb-0">
                        General Information
                      </h6>
                    </div>
                    <form>
                      <div className="mb-3">
                        <span className="text-gray-9 fw-bold mb-2 d-flex">
                          Profile Image
                          <span className="text-danger ms-1">*</span>
                        </span>
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                            <div className="position-relative d-flex align-items-center">
                              <ImageWithBasePath
                                src="assets/img/users/user-01.jpg"
                                className="avatar avatar-xl "
                                alt="User Img"
                              />
                              <Link
                                to="#"
                                className="rounded-trash trash-top d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-trash" />
                              </Link>
                            </div>
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                              <i className="isax isax-image me-1" />
                              Upload Image
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                            <span className="text-gray-9 fs-12">
                              JPG or PNG format, not exceeding 5MB.
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="border-bottom mb-3 pb-2">
                        {/* start row */}
                        <div className="row gx-3">
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Name <span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Email <span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">
                                Mobile Number{" "}
                                <span className="text-danger">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">Gender</label>
                              <CommonSelect
                                options={gender}
                                className="select"
                                defaultValue={gender[0]}
                              />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-lg-4 col-md-6">
                            <div className="mb-3">
                              <label className="form-label">DOB</label>
                              <div className="input-group position-relative mb-3">
                                <DatePicker
                                  className="form-control datetimepicker"
                                  format={{
                                    format: "DD-MM-YYYY",
                                    type: "mask",
                                  }}
                                  getPopupContainer={getModalContainer}
                                  placeholder="DD-MM-YYYY"
                                  suffixIcon={null}
                                />
                                <span className="input-icon-addon fs-16 text-gray-9">
                                  <i className="isax isax-calendar-2" />
                                </span>
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="border-bottom mb-3">
                        <div className="d-flex align-items-center mb-3">
                          <span className="bg-dark avatar avatar-sm me-2 flex-shrink-0">
                            <i className="isax isax-info-circle fs-14" />
                          </span>
                          <h6 className="fs-16 fw-semibold mb-0">
                            Address Information
                          </h6>
                        </div>
                        {/* start row */}
                        <div className="row gx-3">
                          <div className="col-lg-12">
                            <div className="mb-3">
                              <label className="form-label">Address</label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                          <div className="col-md-6">
                            <div className="mb-3">
                              <label className="form-label">Country</label>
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
                              <label className="form-label">State</label>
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
                                City<span className="text-danger ms-1">*</span>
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
                                Postal Code
                                <span className="text-danger ms-1">*</span>
                              </label>
                              <input type="text" className="form-control" />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button type="button" className="btn btn-outline-white">
                          Cancel
                        </button>
                        <button type="button" className="btn btn-primary">
                          Save Changes
                        </button>
                      </div>
                    </form>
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
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4">
          <p className="text-dark mb-0">
            © 2025{" "}
            <Link to="#;" className="link-primary">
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

export default CustomerAccountSettings;
