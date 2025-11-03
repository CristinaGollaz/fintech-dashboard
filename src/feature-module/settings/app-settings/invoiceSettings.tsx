
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { invoicRound } from "../../../core/common/selectOption";
import DefaultEditor from "react-simple-wysiwyg";

const InvoiceSettings = () => {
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
              <div className=" row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Invoice Settings</h6>
                    </div>
                    <form>
                      {/* start row */}
                      <div className="row">
                        <div className="col-md-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Invoice Image
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <div className="d-flex align-items-center flex-wrap row-gap-3  mb-3">
                              <div className="d-flex align-items-center bg-light justify-content-center avatar avatar-xxl border me-3 flex-shrink-0 text-dark frames">
                                <i className="isax isax-image text-primary fs-24" />
                              </div>
                              <div className="profile-upload">
                                <div className="profile-uploader d-flex align-items-center">
                                  <div className="drag-upload-btn btn btn-md btn-primary">
                                    <i className="isax isax-image text-white fs-16 me-1" />
                                    Upload Image
                                    <input
                                      type="file"
                                      className="form-control image-sign"
                                      multiple
                                    />
                                  </div>
                                </div>
                                <div className="mt-2">
                                  <p className="fs-12">
                                    JPG or PNG format, not exceeding 5MB.
                                  </p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-md-8 col-sm-12">
                          <label className="form-label fw-medium">
                            Invoice Prefix{" "}
                          </label>
                        </div>
                        {/* end col */}
                        <div className="col-md-4 col-sm-12">
                          <div className="mb-3">
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-md-8 col-sm-12">
                          <label className="form-label fw-medium">
                            Invoice Round Off{" "}
                          </label>
                        </div>
                        {/* end col */}
                        <div className="col-md-3 col-sm-12">
                          <div className="mb-3 d-flex align-items-center">
                            <CommonSelect
                                options={invoicRound}
                                className="select"
                                defaultValue={invoicRound[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-md-1 col-sm-12">
                          <div className="ms-1 d-flex align-items-center mb-3">
                            <div className="form-check form-check-sm form-switch">
                              <label className="form-check-label form-label m-0">
                                <input
                                  className="form-check-input form-label"
                                  type="checkbox"
                                  role="switch"
                                  defaultChecked
                                />
                              </label>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-md-8 col-sm-12">
                          <label className="form-label fw-medium">
                            Show Company Details{" "}
                          </label>
                        </div>
                        {/* end col */}
                        <div className="col-md-4 col-sm-12">
                          <div className="form-check form-check-sm form-switch text-end">
                            <label className="form-check-label form-label m-0">
                              <input
                                className="form-check-input form-label"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                              />
                            </label>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      {/* start row */}
                      <div className="row align-items-center">
                        <div className="col-md-4 col-sm-12">
                          <label className="form-label fw-medium">
                            Invoice Terms{" "}
                          </label>
                        </div>
                        {/* end col */}
                        <div className="col-md-8 col-sm-12">
                          <div className="editor mb-1">
                            <DefaultEditor />
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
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
  );
};

export default InvoiceSettings;
