
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";

const BarcodeSettings = () => {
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
            <div className="col-xl-12">
              {/* start row */}
              <div className=" row settings-wrapper d-flex">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3">
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Barcode</h6>
                    </div>
                    <form>
                      <div className="vh-100 border-bottom mb-3">
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-8">
                            <label className="form-label fw-medium mb-3">
                              Show Package Date{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-4 mb-3">
                            <div className="form-check form-switch d-flex justify-content-end">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                              />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium mb-3">
                              MRP Label{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue="MRP"
                                />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-8">
                            <label className="form-label fw-medium mb-3">
                              Show Package Date{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-4 mb-3">
                            <div className="form-check form-switch d-flex justify-content-end">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                role="switch"
                                defaultChecked
                              />
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium mb-3">
                              Product Name Font Size{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue={16}
                                />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium mb-3">
                              MRP Font Size{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue={16}
                                />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium mb-3">
                              Barcode Size{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue={10}
                                />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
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
    </>
  );
};

export default BarcodeSettings;
