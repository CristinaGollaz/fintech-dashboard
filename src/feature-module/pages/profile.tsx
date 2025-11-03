import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { city, country, gender, state } from "../../core/common/selectOption";
import { DatePicker } from "antd";

const Profile = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container  */}
        <div className="content content-two">
          {/* start row  */}
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div className="mb-3 border-bottom pb-3">
                <h6 className="mb-0">Profile</h6>
              </div>
              <div className="card mb-0">
                <div className="card-body">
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
                                format={{
                                    format: "DD-MM-YYYY",
                                    type: "mask",
                                }}
                                className="form-control datetimepicker rounded-end"
                                placeholder="dd/mm/yyyy"
                            />
                              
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
                      <button type="submit" className="btn btn-primary">
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
                {/* end card body  */}
              </div>
              {/* end card  */}
            </div>
            {/* end col  */}
          </div>
          {/* end row  */}
        </div>
        {/* container  */}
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

export default Profile;
