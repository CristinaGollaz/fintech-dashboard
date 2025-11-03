
import SettingsSidebar from "../settingsSidebar";
import { Link } from "react-router";

const SystemUpdate = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-lg-12 mx-auto">
              {/* start row */}
              <div className="row">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <form>
                    <div className="d-flex justify-content-between align-items-center pb-3 border-bottom mb-3">
                      <h6 className="mb-0">System Update</h6>
                      <Link to="#" className="btn btn-primary">
                        Check for Updates
                      </Link>
                    </div>
                    <div className="d-flex align-items-center mb-3 pb-1">
                      <span className="avatar avatar-md bg-light rounded-circle me-2">
                        <i className="isax isax-tick-circle5 text-primary fs-24" />
                      </span>
                      <div>
                        <p className="text-dark fw-medium mb-1">
                          You are up to date{" "}
                          <span className="ms-2 badge badge-soft-primary badge-sm">
                            Current Version : 8.0
                          </span>
                        </p>
                        <p className="fs-13">Last Checked : Today 10:30 AM</p>
                      </div>
                    </div>
                    <div className="mb-3">
                      <div
                        className="alert alert-dismissible d-flex align-items-center fade show bg-light border mb-1"
                        role="alert"
                      >
                        <i className="isax isax-info-circle text-info me-2" />
                        Before updating, it's best to back up your files and
                        database and review the changelog.
                      </div>
                    </div>
                    {/* start row */}
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <div>
                          <label className="form-label">
                            Purchase Key <span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                      <div className="col-md-6 mb-3">
                        <div>
                          <label className="form-label">
                            User Name <span className="text-danger">*</span>
                          </label>
                          <input type="text" className="form-control" />
                        </div>
                      </div>
                    </div>
                    {/* end row */}
                  </form>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
          </div>
          {/* end row */}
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

export default SystemUpdate;
