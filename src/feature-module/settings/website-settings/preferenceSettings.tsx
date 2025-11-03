import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";

const PreferenceSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Conatiner*/}
        <div className="content">
          {/* start row*/}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className="row settings-wrapper d-flex">
              <SettingsSidebar/>
                {/* end col*/}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Preferences</h6>
                  </div>
                  <div className="row">
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Products</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Inventory</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Invoices</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Credit Notes</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Quotations</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Delivery Challans</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Customers</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Purchases</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Purchase Order</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Debit Notes</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Suppliers</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Supplier Payments</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Expenses</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Incomes</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Payments</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Transactions</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Bank Accounts</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">Reports</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-xxl-4 col-xl-4 col-sm-6">
                      <div className="d-flex justify-content-between align-items-center border rounded bg-white p-3 mb-3">
                        <p className="text-gray-9 mb-0">User Management</p>
                        <div className="form-check form-switch ps-2">
                          <input
                            className="form-check-input m-0"
                            type="checkbox"
                            defaultChecked
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>{" "}
                {/* end col*/}
              </div>
              {/* end row */}
            </div>{" "}
            {/* end col*/}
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

export default PreferenceSettings;
