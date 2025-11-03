import { Link } from "react-router";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import {
  Currencies,
  currencysymbol,
  dateFormat,
  decimalSeparator,
  defaultLanguage,
  startweek,
  thousandSeparator,
  timeFormat,
  timezone,
} from "../../../core/common/selectOption";
import SettingsSidebar from "../settingsSidebar";

const LocalizationSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content mb-3">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              <div className="row settings-wrapper d-flex">
                <SettingsSidebar />
                {/* end col */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Localization</h6>
                  </div>
                  <div className="d-flex align-items-center mb-3">
                    <span className="p-1 rounded-2 bg-dark text-white d-inline-flex align-items-center justify-content-center me-2">
                      <i className="isax isax-info-circle" />
                    </span>
                    <h6 className="fw-semibold fs-16 mb-0 d-inline-flex align-items-center">
                      Basic Information
                    </h6>
                  </div>
                  <div className="row align-items-center row-gap-3 mb-3">
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Time Zone<span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={timezone}
                          className="select"
                          defaultValue={timezone[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Start Week On
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={startweek}
                          className="select"
                          defaultValue={startweek[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Date Format<span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={dateFormat}
                          className="select"
                          defaultValue={dateFormat[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Time Format<span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={timeFormat}
                          className="select"
                          defaultValue={timeFormat[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Default Language
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={defaultLanguage}
                          className="select"
                          defaultValue={defaultLanguage[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Language Switcher
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <div className="form-check form-switch ps-0">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="border-top mt-2 pt-4">
                        <div className="d-flex align-items-center mb-3">
                          <span className="p-1 rounded-2 bg-dark text-white d-inline-flex align-items-center justify-content-center me-2">
                            <i className="isax isax-dollar-square" />
                          </span>
                          <h5 className="fw-semibold fs-16 mb-0 d-inline-flex align-items-center">
                            Currency Information
                          </h5>
                        </div>
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Currency<span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={Currencies}
                          className="select"
                          defaultValue={Currencies[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Currency Symbol{" "}
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={currencysymbol}
                          className="select"
                          defaultValue={currencysymbol[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Currency Position
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={currencysymbol}
                          className="select"
                          defaultValue={currencysymbol[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Decimal Separator
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={decimalSeparator}
                          className="select"
                          defaultValue={decimalSeparator[0]}
                        />
                      </div>
                    </div>
                    <div className="col-xl-9 col-sm-7">
                      <div className="setting-info">
                        <h6 className="fs-14 fw-medium mb-0">
                          Thousand Separator
                          <span className="text-danger ms-1">*</span>
                        </h6>
                      </div>
                    </div>
                    <div className="col-xl-3 col-sm-5 float-sm-end">
                      <div>
                        <CommonSelect
                          options={thousandSeparator}
                          className="select"
                          defaultValue={thousandSeparator[0]}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between settings-bottom-btn mt-0 border-top pt-3">
                    <button
                      type="button"
                      className="btn btn-outline-white btn-md me-2"
                    >
                      Cancel
                    </button>
                    <button type="button" className="btn btn-primary btn-md">
                      Save Changes
                    </button>
                  </div>
                </div>
              </div>
            </div>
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

export default LocalizationSettings;
