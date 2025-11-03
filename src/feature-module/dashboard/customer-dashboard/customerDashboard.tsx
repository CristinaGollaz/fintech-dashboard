import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import ReactApexChart from "react-apexcharts";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { all_routes } from "../../router/all_routes";

const CustomerDashboard = () => {
  const [radialChart2] = useState<any>({
    chart: {
      type: "donut",
      height: 164,
    },
    series: [30, 10, 30, 30],
    labels: ["Total", "Total", "Total", "Total"],
    colors: ["#7539FF", "#E2B93B", "#27AE60", "#DD2590"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false, // No gap between segments
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "70%",
          labels: {
            show: true, // ✅ Ensure donut center is always visible
            name: {
              show: true,
              text: "Total",
              fontSize: "13px",
              offsetY: -4,
              color: "#5D6772",
            },
            value: {
              show: true,
              fontSize: "18px",
              fontWeight: 700,
              offsetY: 10,
              color: "#051321",
              formatter: function () {
                return "$3656"; // ✅ Always shows this value
              },
            },
          },
        },
      },
    },
    tooltip: {
      enabled: false,
    },
  });
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        <div className="content">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <h6>Dashboard</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="input-icon-end position-relative dashboard-rangepicker">
                <span className="input-icon-addon text-dark">
                  <i className="isax isax-calendar-2" />
                </span>
                <PredefinedDatePicker/>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}
          {/* Start Row */}
          <div className="row">
            {/* Amount */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Total Invoice</p>
                      <h6 className="fs-16 fw-semibold"> ₹250,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-primary text-white avatar-rounded">
                      <i className="isax isax-dollar-circle fs-24" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      5.62%
                    </span>{" "}
                    from last month
                  </p>
                </div>
                <div className="position-absolute start-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/income-report-1.svg"
                    alt="img"
                  />
                </div>
              </div>
            </div>
            {/* /Amount */}
            {/* Outstanding */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Outstanding</p>
                      <h6 className="fs-16 fw-semibold">₹100,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-success text-white avatar-rounded">
                      <i className="isax isax-bag-2 fs-24" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      11.4%
                    </span>{" "}
                    from last month
                  </p>
                </div>
                <div className="position-absolute start-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/income-report-2.svg"
                    alt="img"
                  />
                </div>
              </div>
            </div>
            {/* /Outstanding */}
            {/* Overdue */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Overdue</p>
                      <h6 className="fs-16 fw-semibold">₹400,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-warning text-white avatar-rounded">
                      <i className="isax isax-wallet-3 fs-24" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      8.12%
                    </span>{" "}
                    from last month
                  </p>
                </div>
                <div className="position-absolute start-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/income-report-3.svg"
                    alt="img"
                  />
                </div>
              </div>
            </div>
            {/* /Overdue */}
            {/* Cancelled */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Cancelled</p>
                      <h6 className="fs-16 fw-semibold">₹300,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-danger text-white avatar-rounded">
                      <i className="isax isax-wallet-money fs-24" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      7.45%
                    </span>{" "}
                    from last month
                  </p>
                </div>
                <div className="position-absolute start-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/income-report-4.svg"
                    alt="img"
                  />
                </div>
              </div>
            </div>
            {/* /Cancelled */}
          </div>
          {/* End Row */}
          <div className="row">
            {/* Start Sales Analytics */}
            <div className="col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-4">
                    <h6 className="mb-1">Invoice Detail</h6>
                  </div>
                  <div className="bg-dark-gradient  p-3 rounded mb-2">
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <h6 className="fs-16 fw-semibold  text-white">
                        #INV215654
                      </h6>
                      <span className="badge badge-sm badge-danger bg-danger">
                        Due in 8 days
                      </span>
                    </div>
                    <div className="row">
                      <div className="col">
                        <div>
                          <p className="fs-13 text-light mb-1">Issued On</p>
                          <h6 className="fs-14 text-white fw-semibold text-truncate">
                            25 Jan 2025
                          </h6>
                        </div>
                      </div>
                      <div className="col">
                        <div>
                          <p className="fs-13 text-light mb-1">Due Date</p>
                          <h6 className="fs-14 text-white fw-semibold text-truncate">
                            31 Jan 2025
                          </h6>
                        </div>
                      </div>
                      <div className="col">
                        <div>
                          <p className="fs-13 text-light mb-1">Recurring</p>
                          <h6 className="fs-14 text-white fw-semibold text-truncate">
                            Monthly
                          </h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card border-0 bg-light mb-3 shadow-none">
                    <div className="card-body">
                      <div className="mb-3 pb-2 border-bottom">
                        <p className="text-dark mb-1">
                          Amount <span className="float-end">$565</span>
                        </p>
                        <p className="text-dark mb-1">
                          GST (9%) <span className="float-end">$18</span>
                        </p>
                        <p className="text-dark mb-1">
                          Amount{" "}
                          <span className="text-danger float-end">- $18</span>
                        </p>
                      </div>
                      <h6>
                        Total (USD) <span className="float-end">$596</span>
                      </h6>
                    </div>
                  </div>
                  <div className="row g-2">
                    <div className="col pt-1">
                      <Link
                        to="#"
                        className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
                      >
                        <i className="isax isax-money-send5 me-1" />
                        Pay
                      </Link>
                    </div>
                    <div className="col pt-1">
                      <Link
                        to="#"
                        className="btn btn-dark w-100 d-flex align-items-center justify-content-center"
                      >
                        <i className="isax isax-document-download5 me-1" />
                        Download
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* End Sales Analytics */}
            {/* Start Invoice Analytics */}
            <div className="col-xl-4 col-lg-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-4">
                    <h6 className="mb-1">Payment Statistics</h6>
                  </div>
                  <div className="mb-2">
                    <div id="radial-chart2" className="chart-set">
                      <ReactApexChart
                        id="radial-chart-two"
                        options={radialChart2}
                        series={radialChart2.series}
                        type="donut"
                        height={164}
                      />
                    </div>
                  </div>
                  <div className="d-flex align-items-center flex-wrap justify-content-center gap-2 mb-3">
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-success fs-11 me-1" />
                      Paid
                    </p>
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-primary fs-11 me-1" />
                      Partially
                    </p>
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-warning fs-11 me-1" />
                      Unpaid
                    </p>
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-pink fs-11 me-1" />
                      Overdue
                    </p>
                  </div>
                  <div className="border rounded p-2 mb-3">
                    <div className="row g-2">
                      <div className="col d-flex border-end">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Invoiced</p>
                          <h6 className="fs-16 fw-semibold">$9965</h6>
                        </div>
                      </div>
                      <div className="col d-flex border-end">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Paid</p>
                          <h6 className="fs-16 fw-semibold">$996</h6>
                        </div>
                      </div>
                      <div className="col d-flex border-end">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Partial</p>
                          <h6 className="fs-16 fw-semibold">$6562</h6>
                        </div>
                      </div>
                      <div className="col d-flex">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Unpaid</p>
                          <h6 className="fs-16 fw-semibold">$478</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between pt-1 gap-3">
                    <p className="mb-0">
                      Updated from the last transaction on Sunday, 24 Mar 2025
                    </p>
                    <Link
                      to="#"
                      className="btn btn-md rounded-2 bg-light flex-shrink-0 fs-16 text-gray-9 border"
                    >
                      <i className="isax isax-refresh fs-16" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            {/* End Invoice Analytics */}
            {/* Start Recent Activities */}
            <div className="col-xl-4 col-lg-6 d-flex">
              <div className="card flex-fill overflow-hidden">
                <div className="card-body pb-0">
                  <div className="mb-0">
                    <h6 className="mb-1 pb-3 mb-3 border-bottom">
                      Recent Activities
                    </h6>
                    <div className="recent-activities">
                      <div className="d-flex align-items-center pb-3">
                        <span className="border z-1 border-primary rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center bg-white p-1">
                          <i className="fa fa-circle fs-8 text-primary" />
                        </span>
                        <div className="recent-activities-flow">
                          <p className="mb-1">
                            Status Changed to{" "}
                            <span className="text-gray-9 fw-semibold">
                              Partially Paid
                            </span>
                          </p>
                          <p className="mb-0 d-inline-flex align-items-center fs-13">
                            <i className="isax isax-calendar-25 me-1" />
                            19 Jan 2025
                          </p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center pb-3">
                        <span className="border z-1 border-primary rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center bg-white p-1">
                          <i className="fa fa-circle fs-8 text-primary" />
                        </span>
                        <div className="recent-activities-flow">
                          <p className="mb-1">
                            <span className="text-gray-9 fw-semibold">
                              $300
                            </span>{" "}
                            Partial Amount Paid on{" "}
                            <span className="text-gray-9 fw-semibold">
                              Paypal
                            </span>
                          </p>
                          <p className="mb-0 d-inline-flex align-items-center fs-13">
                            <i className="isax isax-calendar-25 me-1" />
                            18 Jan 2025
                          </p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center pb-3">
                        <span className="border z-1 border-primary rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center bg-white p-1">
                          <i className="fa fa-circle fs-8 text-primary" />
                        </span>
                        <div className="recent-activities-flow">
                          <p className="mb-1">
                            New Expenses added{" "}
                            <span className="text-gray-9 fw-semibold">
                              #TR018756
                            </span>
                          </p>
                          <p className="mb-0 d-inline-flex align-items-center fs-13">
                            <i className="isax isax-calendar-25 me-1" />
                            18 Jan 2025
                          </p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center pb-3">
                        <span className="border z-1 border-primary rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center bg-white p-1">
                          <i className="fa fa-circle fs-8 text-primary" />
                        </span>
                        <div className="recent-activities-flow">
                          <p className="mb-1">
                            Estimate Created{" "}
                            <span className="text-gray-9 fw-semibold">
                              #ES458789
                            </span>
                          </p>
                          <p className="mb-0 d-inline-flex align-items-center fs-13">
                            <i className="isax isax-calendar-25 me-1" />
                            17 Jan 2025
                          </p>
                        </div>
                      </div>
                      <div className="d-flex align-items-center pb-0">
                        <span className="border z-1 border-primary rounded-circle flex-shrink-0 d-flex align-items-center justify-content-center bg-white p-1">
                          <i className="fa fa-circle fs-8 text-primary" />
                        </span>
                        <div className="recent-activities-flow">
                          <p className="mb-1">
                            <span className="text-gray-9 fw-semibold">
                              $147
                            </span>{" "}
                            Partial Amount Paid on{" "}
                            <span className="text-gray-9 fw-semibold">
                              Stripe
                            </span>
                          </p>
                          <p className="mb-0 d-inline-flex align-items-center fs-13">
                            <i className="isax isax-calendar-25 me-1" />
                            17 Jan 2025
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Link
                  to="#"
                  className="btn w-100 fs-14 py-2 shadow-lg fw-medium"
                >
                  View All
                </Link>
              </div>
            </div>
            {/* End Recent Activities */}
          </div>
          <div className="row">
            {/* Start Recent Invoices */}
            <div className="col-xl-8 d-flex">
              <div className="card flex-fill w-100">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3">
                    <h6 className="mb-1">Recent Invoices</h6>
                    <Link
                      to={all_routes.customerInvoices}
                      className="btn btn-sm btn-dark mb-1"
                    >
                      View all Invoices
                    </Link>
                  </div>
                  <div className="table-responsive border recent-invoice-table table-nowrap">
                    <table className="table m-0">
                      <thead className="table-light">
                        <tr>
                          <th>ID</th>
                          <th>Amount</th>
                          <th>Paid</th>
                          <th>Status</th>
                          <th>Payment Mode</th>
                          <th>Due Date</th>
                          <th />
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00025
                            </Link>
                          </td>
                          <td className="text-dark">$10,000</td>
                          <td>$5,000</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Cash</td>
                          <td>04 Mar 2025</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-primary d-inline-flex align-items-center"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00024
                            </Link>
                          </td>
                          <td className="text-dark">$25,750</td>
                          <td>$10,750</td>
                          <td>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              Unpaid
                              <i className="isax isax-slash ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Check</td>
                          <td>20 Feb 2025</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-soft-info d-inline-flex align-items-center border-0 text-gray-3"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00023
                            </Link>
                          </td>
                          <td className="text-dark">$1,20,500</td>
                          <td>$60,000</td>
                          <td>
                            <span className="badge badge-soft-danger badge-sm d-inline-flex align-items-center">
                              Cancelled
                              <i className="isax isax-close-circle ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Check</td>
                          <td>12 Nov 2024</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-primary d-inline-flex align-items-center"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00022
                            </Link>
                          </td>
                          <td className="text-dark">$7,50,300</td>
                          <td>$60,000</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Partially Paid
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Check</td>
                          <td>25 Oct 2024</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-primary d-inline-flex align-items-center"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00016
                            </Link>
                          </td>
                          <td className="text-dark">$9,99,999</td>
                          <td>$4,00,000</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Partially Paid
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Cash</td>
                          <td>18 Oct 2024</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-primary d-inline-flex align-items-center"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00015
                            </Link>
                          </td>
                          <td className="text-dark">$87,650</td>
                          <td>$40,000</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Check</td>
                          <td>22 Sep 2024</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-soft-info d-inline-flex align-items-center border-0 text-gray-3"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                        <tr className="border-white">
                          <td>
                            <Link
                              to={all_routes.invoiceDetails}
                              className="link-default"
                            >
                              INV00014
                            </Link>
                          </td>
                          <td className="text-dark">$69,420</td>
                          <td>$30,000</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Partially Paid
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                          <td className="text-dark">Cash</td>
                          <td>15 Sep 2024</td>
                          <td>
                            <Link
                              to="#"
                              className="btn btn-sm btn-primary d-inline-flex align-items-center"
                            >
                              <i className="isax isax-money-send5 me-1" />
                              Pay
                            </Link>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
            {/* End Recent Invoices */}
            {/* Start Recent Transactions */}
            <div className="col-xl-4 d-flex">
              <div className="card flex-fill w-100">
                <div className="card-body">
                  <div className="mb-0">
                    <h6 className="mb-3">Recent Transactions</h6>
                    <h6 className="fs-14 fw-semibold mb-3">Today</h6>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg rounded-pill border bg-light p-2 flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/icons/paypal-icon.svg"
                            alt="img"
                            className="img-fluid"
                          />
                        </span>
                        <div className="ms-2">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Andrew James
                          </h6>
                          <p>#INV45478</p>
                        </div>
                      </div>
                      <span className="badge badge-soft-success badge-lg d-inline-flex align-items-center">
                        + $989.15
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mb-3 border-bottom pb-3">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg rounded-pill border bg-light p-2 flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/icons/card-icon.svg"
                            alt="img"
                            className="img-fluid"
                          />
                        </span>
                        <div className="ms-2">
                          <h6 className="fs-14 fw-semibold mb-1">
                            John Carter
                          </h6>
                          <p>#INV45477</p>
                        </div>
                      </div>
                      <span className="badge badge-soft-danger badge-lg d-inline-flex align-items-center">
                        - $300.12
                      </span>
                    </div>
                    <h6 className="fs-14 fw-semibold mb-3">Yesterday</h6>
                    <div className="d-flex align-items-center justify-content-between mb-3">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg rounded-pill border bg-light p-2 flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/icons/card-icon.svg"
                            alt="img"
                            className="img-fluid"
                          />
                        </span>
                        <div className="ms-2">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Sophia White
                          </h6>
                          <p>#INV45476</p>
                        </div>
                      </div>
                      <span className="badge badge-soft-success badge-lg d-inline-flex align-items-center">
                        + $669
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between">
                      <div className="d-flex align-items-center">
                        <span className="avatar avatar-lg rounded-pill border bg-light p-2 flex-shrink-0">
                          <ImageWithBasePath
                            src="assets/img/icons/card-icon.svg"
                            alt="img"
                            className="img-fluid"
                          />
                        </span>
                        <div className="ms-2">
                          <h6 className="fs-14 fw-semibold mb-1">
                            Daniel Martinez
                          </h6>
                          <p>#INV45475</p>
                        </div>
                      </div>
                      <span className="badge badge-soft-success badge-lg d-inline-flex align-items-center">
                        + $474.22
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* End Recent Transactions */}
          </div>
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

export default CustomerDashboard;
