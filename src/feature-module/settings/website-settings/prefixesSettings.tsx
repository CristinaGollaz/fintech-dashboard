import { Link } from "react-router";
import SettingsSidebar from "../settingsSidebar";

const PrefixesSettings = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container*/}
        <div className="content">
          {/* start row  */}
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row  */}
              <div className="row settings-wrapper d-flex">
                <SettingsSidebar/>
                {/* end col  */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">Prefixes</h6>
                  </div>
                  {/* start row */}
                  <div className="row">
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Product</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            PRO -
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Invoice</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            INV -
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Transaction</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            TXN -
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Purchase</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            PUR -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Reference Number</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            REF -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Debit Note</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            DN -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Credit Note</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            CN -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Purchase Order</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            PO -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Payments</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            PAY -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Quotation</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            QUO -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Expense</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            EXP -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Income</label>
                        <div className="input-group d-flex align-items-center mb-3">
                          <span className="input-group-text border-end-0 fs-14 pe-1">
                            INC -{" "}
                          </span>
                          <input
                            type="text"
                            className="form-control border-start-0 ps-0"
                            aria-label="Username"
                          />
                        </div>
                      </div>
                    </div>
                    {/* end col */}
                  </div>
                  {/* end row */}
                </div>{" "}
                {/* end col  */}
              </div>
              {/* end row  */}
            </div>{" "}
            {/* end col  */}
          </div>
          {/* end row  */}
        </div>
        {/* container*/}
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

export default PrefixesSettings;
