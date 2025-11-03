
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { Currency } from "../../../core/common/selectOption";

const SassSettings = () => {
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
                      <h6 className="mb-0">Saas Settings</h6>
                    </div>
                    <form>
                      <div className="card-body vh-100 border-bottom mb-3">
                        <div className="row align-items-center mb-3">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium">
                              Default Currency
                            </label>
                          </div>
                          <div className="col-md-4 col-sm-12">
                          <CommonSelect
                                options={Currency}
                                className="select"
                                defaultValue={Currency[1]}
                            />
                          </div>
                        </div>
                        <div className="row align-items-center mb-3">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium">
                              Days between initial warning and subscription ends
                            </label>
                          </div>
                          <div className="col-md-4 col-sm-12">
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="row align-items-center mb-3">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium">
                              Interval days between warnings
                            </label>
                          </div>
                          <div className="col-md-4 col-sm-12">
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="row align-items-center mb-3">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium">
                              Maximum Free Domain A Subscriber Can Create
                            </label>
                          </div>
                          <div className="col-md-4 col-sm-12">
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        <div className="row align-items-center mb-3">
                          <div className="col-9">
                            <label className="form-label fw-medium">
                              Email Verification
                            </label>
                          </div>
                          <div className="col-3 d-flex justify-content-end">
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                              />
                            </div>
                          </div>
                        </div>
                        <div className="row align-items-center">
                          <div className="col-9">
                            <label className="form-label fw-medium">
                              Auto approve Domain creation request
                            </label>
                          </div>
                          <div className="col-3 d-flex justify-content-end">
                            <div className="form-check form-switch">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="modal-footer justify-content-between">
                        <Link
                          to="#"
                          data-bs-dismiss="modal"
                          className="btn btn-back me-2 border"
                        >
                          Cancel
                        </Link>
                        <Link
                          to="#"
                          data-bs-dismiss="modal"
                          className="btn btn-primary"
                        >
                          Save Changes
                        </Link>
                      </div>
                    </form>
                  </div>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
          </div>
          {/* end row */}
        </div>
        {/* Start Content */}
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

export default SassSettings;
