
import { Link } from "react-router";
import PredefinedDatePicker from "../../../core/common/datePicker";

const ProfitLossReport = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container  */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6 className="mb-0">Profit &amp; Loss Report</h6>
            </div>
            <div className="my-xl-auto">
              <div className="dropdown">
                <Link
                  to="#"
                  className="btn btn-outline-white d-inline-flex align-items-center"
                  data-bs-toggle="dropdown"
                >
                  <i className="isax isax-export-1 me-1" />
                  Export
                </Link>
                <ul className="dropdown-menu">
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as PDF
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="#">
                      Download as Excel
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          <div className="border-bottom mb-3">
            {/* start row */}
            <div className="row">
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="d-flex bg-body-tertiary p-2 rounded-2 align-items-center justify-content-between mb-2">
                      <div>
                        <p className="mb-1">Total Revenue</p>
                        <h6 className="fs-16 fw-semibold mb-0">$250,000</h6>
                      </div>
                      <div>
                        <span className="badge badge-outline-primary p-2 rounded-circle">
                          <i className="isax isax-dollar-circle fs-16" />
                        </span>
                      </div>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        5.62%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="d-flex bg-body-tertiary p-2 rounded-2 align-items-center justify-content-between mb-2">
                      <div>
                        <p className="mb-1">Total Expenses</p>
                        <h6 className="fs-16 fw-semibold mb-0">$100,000</h6>
                      </div>
                      <div>
                        <span className="badge badge-outline-success p-2 rounded-circle">
                          <i className="isax isax-bag-2 fs-16" />
                        </span>
                      </div>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        11.4%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="d-flex bg-body-tertiary p-2 rounded-2 align-items-center justify-content-between mb-2">
                      <div>
                        <p className="mb-1">Net Profit</p>
                        <h6 className="fs-16 fw-semibold mb-0">$400,000</h6>
                      </div>
                      <div>
                        <span className="badge badge-outline-warning rounded-circle p-2">
                          <i className="isax isax-wallet-3 fs-16" />
                        </span>
                      </div>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        8.12%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
              <div className="col-xl-3 col-lg-4 col-md-6">
                <div className="card position-relative shadow-lg">
                  <div className="card-body">
                    <div className="d-flex bg-body-tertiary p-2 rounded-2 align-items-center justify-content-between mb-2">
                      <div>
                        <p className="mb-1">Profit Margin</p>
                        <h6 className="fs-16 fw-semibold mb-0">80%</h6>
                      </div>
                      <div>
                        <span className="badge badge-outline-danger p-2 rounded-circle">
                          <i className="isax isax-wallet-money fs-16" />
                        </span>
                      </div>
                    </div>
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        7.45%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
              {/* end col */}
            </div>
            {/* end row */}
          </div>
          {/* Start Table Search */}
          <div className="mb-3">
            <div className="d-flex align-items-center gap-2 flex-wrap">
              <div className="input-icon-start position-relative">
                <span className="input-icon-addon">
                  <i className="isax isax-search-normal" />
                </span>
                <input
                  type="text"
                  className="form-control form-control-sm bg-white"
                  placeholder="Search"
                />
              </div>
              <div
                id="reportrange"
                className="reportrange-picker d-flex align-items-center"
              >
                <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                <PredefinedDatePicker />
              </div>
            </div>
          </div>
          {/* End Table Search */}
          {/* Start Table List */}
          <div className="table-responsive table-nowrap">
            <table className="table border mb-0">
              <thead className="table-light">
                <tr>
                  <th className="no-sort" />
                  <th className="no-sort">Jan 2025</th>
                  <th className="no-sort">Feb 2025</th>
                  <th className="no-sort">Mar 2025</th>
                  <th className="no-sort">Apr 2025</th>
                  <th className="no-sort">May 2025</th>
                  <th className="no-sort">Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-end">
                    <p className="text-dark fw-semibold">Income</p>
                  </td>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
                <tr>
                  <td className="border-end">Stripe Sales</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                </tr>
                <tr>
                  <td className="border-end">Service</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                </tr>
                <tr>
                  <td className="border-end">Purchase Return</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                </tr>
                <tr>
                  <td className="bg-light border-end">
                    <p className="text-dark fw-semibold">Gross Profit</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$151,775</p>
                  </td>
                </tr>
                <tr>
                  <td className="border-end">
                    <p className="text-dark fw-semibold">Expense</p>
                  </td>
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                  <td />
                </tr>
                <tr>
                  <td className="border-end">Exchange Gain or Losse</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                  <td>$25,750</td>
                </tr>
                <tr>
                  <td className="border-end">Stripe Fees</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                  <td>$50,125</td>
                </tr>
                <tr>
                  <td className="border-end">Purchase Return</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                  <td>$75,900</td>
                </tr>
                <tr>
                  <td className="bg-light border-end">
                    <p className="text-dark fw-semibold">Total Expense</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$99,999</p>
                  </td>
                </tr>
                <tr>
                  <td className="bg-light border-end">
                    <p className="text-dark fw-semibold">Net Income</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$2,69,276</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$2,75,638</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$2,51,629</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$7,96,543</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$2,69,276</p>
                  </td>
                  <td className="bg-light">
                    <p className="text-dark fw-semibold">$2,75,638</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* End Table List */}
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

export default ProfitLossReport;
