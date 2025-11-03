import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";

const AiConfiguration = () => {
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
            <div className="col-lg-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                {/* Start setteing sidebar */}
                <SettingsSidebar />
                {/* end col */}
                {/* End setteing sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">AI Configuration</h6>
                  </div>
                  <form>
                    {/* start row */}
                    <div className="row align-items-center mb-3">
                      <div className="col-md-8">
                        <label className="form-label text-dark d-block mb-0">
                          API Key
                        </label>
                        <span className="fs-13">Enter Your API Key</span>
                      </div>
                      {/* end col */}
                      <div className="col-md-4">
                        <div className="d-flex justify-content-end">
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    {/* start row */}
                    <div className="row align-items-center mb-3">
                      <div className="col-9">
                        <label className="form-label d-block mb-0 text-dark">
                          Enable AI Chat Globally
                        </label>
                        <span className="fs-13">
                          Seamless AI Chat Support Across the Globe
                        </span>
                      </div>
                      {/* end col */}
                      <div className="col-3">
                        <div className="d-flex justify-content-end">
                          <div className="form-check form-check-sm form-switch">
                            <input
                              className="form-check-input form-label"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    {/* start row */}
                    <div className="row align-items-center mb-3">
                      <div className="col-9">
                        <label className="form-label d-block mb-0 text-dark">
                          Enable AI for Admin
                        </label>
                        <span className="fs-13">
                          Empower Admins with AI-Driven Automation
                        </span>
                      </div>
                      {/* end col */}
                      <div className="col-3">
                        <div className="d-flex justify-content-end">
                          <div className="form-check form-check-sm form-switch">
                            <input
                              className="form-check-input form-label"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    {/* start row */}
                    <div className="row align-items-center mb-3">
                      <div className="col-9">
                        <label className="form-label d-block mb-0 text-dark">
                          Enable AI for Users
                        </label>
                        <span className="fs-13">
                          Enhance User Experience with AI Assistance
                        </span>
                      </div>
                      {/* end col */}
                      <div className="col-3">
                        <div className="d-flex justify-content-end">
                          <div className="form-check form-check-sm form-switch">
                            <input
                              className="form-check-input form-label"
                              type="checkbox"
                              role="switch"
                              defaultChecked
                            />
                          </div>
                        </div>
                      </div>
                      {/* end col */}
                    </div>
                    {/* end row */}
                    <div className="pt-4 mt-4 border-top mb-3">
                      <div className="d-flex justify-content-between">
                        <Link
                          to="#"
                          className="btn btn-outline-white me-3"
                          data-bs-dismiss="modal"
                        >
                          Cancel
                        </Link>
                        <button type="button" className="btn btn-primary">
                          Save Changes
                        </button>
                      </div>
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
  );
};

export default AiConfiguration;
