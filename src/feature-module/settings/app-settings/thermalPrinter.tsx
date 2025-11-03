
import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { Printer } from "../../../core/common/selectOption";

const ThermalPrinter = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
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
                      <h6 className="mb-0">Thermal Printer</h6>
                    </div>
                    <form>
                      <div className="">
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-9">
                            <label className="form-label fw-medium mb-3">
                              Show Terms on ThermalPrint{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-3 mb-3">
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
                          <div className="col-9">
                            <label className="form-label fw-medium mb-3">
                              Show Google Reviews QR{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-3 mb-3">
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
                          <div className="col-9">
                            <label className="form-label fw-medium mb-3">
                              Show Taxable Amount{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-3 mb-3">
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
                          <div className="col-9">
                            <label className="form-label fw-medium mb-3">
                              Show Company Details{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-3 mb-3">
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
                          <div className="col-9">
                            <label className="form-label fw-medium mb-3">
                              Show Item Description{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-3 mb-3">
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
                            <label className="form-label fw-medium">
                              Organization Name Font Size{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue={24}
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
                            <label className="form-label fw-medium">
                              Company Name Font Size{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <div>
                              <div className="mb-3">
                                <input
                                  type="text"
                                  className="form-control"
                                  defaultValue={24}
                                />
                              </div>
                            </div>
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center mb-3">
                          <div className="col-md-8 col-sm-12">
                            <label className="form-label fw-medium">
                              Select Printer{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-4 col-sm-12">
                            <CommonSelect
                                options={Printer}
                                className="select"
                                defaultValue={Printer[0]}
                            />
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
                        {/* start row */}
                        <div className="row align-items-center">
                          <div className="col-md-6 col-sm-12">
                            <label className="form-label fw-medium">
                              Notes{" "}
                            </label>
                          </div>
                          {/* end col */}
                          <div className="col-md-6 col-sm-12">
                            <textarea
                              className="form-control"
                              placeholder=""
                              defaultValue={""}
                            />
                          </div>
                          {/* end col */}
                        </div>
                        {/* end row */}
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

export default ThermalPrinter;
