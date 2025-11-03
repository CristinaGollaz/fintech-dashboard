import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import CommonSelect from "../../../core/common/common-select/commonSelect";
import { Charts } from "../../../core/common/selectOption";
import ReactApexChart from "react-apexcharts";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { all_routes } from "../../router/all_routes";

const AdminDashboard2 = () => {
  const [salesAnalytics] = useState<any>({
    chart: {
      height: 300,
      type: "bar",
      toolbar: {
        show: false,
      },
    },
    series: [
      {
        name: "Received ",
        data: [80, 100, 50, 50, 80, 60, 100, 60, 40, 55, 30, 70],
      },
      {
        name: "Pending ",
        data: [40, 60, 60, 60, 20, 80, 40, 20, 50, 70, 40, 60],
      },
    ],
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    label: {
      show: false,
    },
    colors: ["#2F80ED", "#E2B93B"],
    grid: {
      borderColor: "#E2E4E6",
      strokeDashArray: 5,
      padding: {
        right: -10,
        left: 0,
      },
    },
    xaxis: {
      categories: [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ],
    },
    yaxis: {
      min: 0,
      max: 100,
      labels: {
        offsetX: -15,
        formatter: (val: any) => {
          return "$" + val / 1;
        },
      },
    },
    fill: {
      opacity: 1,
    },
  });
  const [invoiceAnalytics] = useState<any>({
    series: [40, 35, 25], // Percentages for each section
    chart: {
      type: "donut",
      height: 240,
    },
    labels: ["Invoiced", "Received", "Pending"], // Labels for the data
    colors: ["#2F80ED", "#27AE60", "#E2B93B"], // Colors from the image
    plotOptions: {
      pie: {
        donut: {
          size: "70%",
          labels: {
            show: false,
            total: {
              show: true,
              label: "Leads",
              formatter: function () {
                return "589";
              },
            },
          },
        },
      },
    },
    dataLabels: {
      enabled: true,
    },
    legend: {
      show: true,
      position: "bottom",
    },
    label: {
      show: false,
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
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Dashboard</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="dropdown me-1">
                <Link
                  className="btn btn-primary d-flex align-items-center justify-content-center dropdown-toggle"
                  data-bs-toggle="dropdown"
                  to="#"
                  role="button"
                >
                  Create New
                </Link>
                <ul className="dropdown-menu dropdown-menu-start">
                  <li>
                    <Link
                      to={all_routes.addInvoice}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-text-1 me-2" />
                      Invoice
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.expenses}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-send me-2" />
                      Expense
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addCreditNotes}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-add me-2" />
                      Credit Notes
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addDebitNotes}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-money-recive me-2" />
                      Debit Notes
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addPurchaseOrders}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document me-2" />
                      Purchase Order
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addquotations}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-download me-2" />
                      Quotation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to={all_routes.addDeliveryChallans}
                      className="dropdown-item d-flex align-items-center"
                    >
                      <i className="isax isax-document-forward me-2" />
                      Delivery Challan
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="dropdown me-1">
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
              <div
                id="reportrange"
                className="reportrange-picker d-flex align-items-center"
              >
                <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                <PredefinedDatePicker/>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}

          {/* Start row */}
          <div className="row">
            {/* Start Amount */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Amount Due</p>
                      <h6 className="fs-16 fw-semibold">$25,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-primary text-white avatar-rounded">
                      <i className="isax isax-receipt-item fs-16" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      5.62%
                    </span>{" "}
                    from last month
                  </p>
                </div>{" "}
                {/* End card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-04.svg"
                    alt="img"
                  />
                </div>
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Amount */}
            {/* Start Customers */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Customers</p>
                      <h6 className="fs-16 fw-semibold">18,500</h6>
                    </div>
                    <span className="avatar avatar-lg bg-success text-white avatar-rounded">
                      <i className="isax isax-tick-circle fs-16" />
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
                {/* End card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-05.svg"
                    alt="img"
                  />
                </div>
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Customers */}
            {/* Start Invoices */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Invoices</p>
                      <h6 className="fs-16 fw-semibold">6,500</h6>
                    </div>
                    <span className="avatar avatar-lg bg-warning text-white avatar-rounded">
                      <i className="isax isax-timer fs-16" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-success d-inline-flex align-items-center">
                      <i className="isax isax-send me-1" />
                      8.52%
                    </span>{" "}
                    from last month
                  </p>
                </div>
                {/* End card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-06.svg"
                    alt="img"
                  />
                </div>
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Invoices */}
            {/* Start Estimates */}
            <div className="col-sm-6 col-xl-3 d-flex">
              <div className="card overflow-hidden z-1 flex-fill">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between border-bottom mb-2 pb-2">
                    <div>
                      <p className="mb-1">Estimates</p>
                      <h6 className="fs-16 fw-semibold">2,000</h6>
                    </div>
                    <span className="avatar avatar-lg bg-danger text-white avatar-rounded">
                      <i className="isax isax-information fs-16" />
                    </span>
                  </div>
                  <p className="fs-13">
                    <span className="text-danger d-inline-flex align-items-center">
                      <i className="isax isax-received me-1" />
                      7.45%
                    </span>{" "}
                    from last month
                  </p>
                </div>{" "}
                {/* End card body */}
                <div className="position-absolute end-0 bottom-0 z-n1">
                  <ImageWithBasePath
                    src="assets/img/bg/card-bg-07.svg"
                    alt="img"
                  />
                </div>
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Estimates */}
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            {/* Start Sales Analytics */}
            <div className="col-xl-8 d-flex">
              <div className="card flex-fill">
                <div className="card-body pb-0">
                  <div className="mb-3 d-flex align-items-center justify-content-between">
                    <h6 className="mb-1">Sales Analytics</h6>
                    <div className="select-sm mb-1">
                      <CommonSelect
                        className="select"
                        options={Charts}
                        defaultValue={Charts[0]}
                      />
                    </div>
                  </div>
                  <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                    <div>
                      <div className="d-flex align-items-center flex-wrap gap-3">
                        <div>
                          <p className="fs-13 mb-1">Total Sales</p>
                          <h6 className="fs-16 fw-semibold text-primary">
                            $1000
                          </h6>
                        </div>
                        <div>
                          <p className="fs-13 mb-1">Receipts</p>
                          <h6 className="fs-16 fw-semibold text-success">
                            $2100
                          </h6>
                        </div>
                        <div>
                          <p className="fs-13 mb-1">Expenses</p>
                          <h6 className="fs-16 fw-semibold text-danger">
                            $300
                          </h6>
                        </div>
                        <div>
                          <p className="fs-13 mb-1">Earnings</p>
                          <h6 className="fs-16 fw-semibold">$700</h6>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <p className="fs-13 text-dark d-flex align-items-center mb-0">
                        <i className="fa-solid fa-circle text-info fs-12 me-1" />
                        Received{" "}
                      </p>
                      <p className="fs-13 text-dark d-flex align-items-center mb-0">
                        <i className="fa-solid fa-circle text-warning fs-12 me-1" />
                        Pending
                      </p>
                    </div>
                  </div>
                  <div id="sales_analytics">
                    <ReactApexChart
                      id="sales-analytics"
                      options={salesAnalytics}
                      series={salesAnalytics.series}
                      type="bar"
                      height={300}
                    />
                  </div>
                </div>
                {/* End card body */}
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Sales Analytics */}
            {/* Start Invoice Analytics */}
            <div className="col-xl-4 d-flex">
              <div className="card flex-fill">
                <div className="card-body">
                  <div className="mb-3 d-flex align-items-center justify-content-between">
                    <h6 className="mb-1">Invoice Analytics</h6>
                    <div className="select-sm mb-1">
                      <CommonSelect
                        className="select"
                        options={Charts}
                        defaultValue={Charts[0]}
                      />
                    </div>
                  </div>
                  <div id="invoice_analytics">
                    <ReactApexChart
                      id="invoice-analytics"
                      options={invoiceAnalytics}
                      series={invoiceAnalytics.series}
                      type="donut"
                      height={240}
                    />
                  </div>
                  <div className="d-flex align-items-center justify-content-around gap-3 mb-3">
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-primary fs-12 me-1" />
                      Invoiced{" "}
                    </p>
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-success fs-12 me-1" />
                      Received
                    </p>
                    <p className="fs-13 text-dark d-flex align-items-center mb-0">
                      <i className="fa-solid fa-square text-warning fs-12 me-1" />
                      Pending
                    </p>
                  </div>
                  <div className="border rounded p-2">
                    <div className="row g-2">
                      <div className="col d-flex border-end ">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Invoiced</p>
                          <h6 className="fs-16 fw-semibold">$9965</h6>
                        </div>
                      </div>
                      <div className="col d-flex border-end ">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Received</p>
                          <h6 className="fs-16 fw-semibold">$996</h6>
                        </div>
                      </div>
                      <div className="col d-flex">
                        <div className="text-center flex-fill">
                          <p className="fs-13 mb-1">Pending</p>
                          <h6 className="fs-16 fw-semibold">$478</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* End card body */}
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Invoice Analytics */}
          </div>
          {/* End row */}
          {/* Start row */}
          <div className="row">
            {/* Start Recent Invoices */}
            <div className="col-lg-6">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3">
                    <h6 className="mb-1">Recent Invoices</h6>
                    <Link
                      to={all_routes.invoice}
                      className="btn btn-sm btn-dark mb-1"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="table-responsive border table-nowrap">
                    <table className="table m-0">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Amount</th>
                          <th>Due Date</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-25.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Emily Clark</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$10,000</td>
                          <td>04 Mar 2025</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-19.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">John Carter</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$25,750</td>
                          <td>20 Feb 2025</td>
                          <td>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              Partially Paid
                              <i className="isax isax-slash ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-16.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Sophia White</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$1,20,500</td>
                          <td>12 Nov 2024</td>
                          <td>
                            <span className="badge badge-soft-danger badge-sm d-inline-flex align-items-center">
                              Overdue
                              <i className="isax isax-close-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-08.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Michael Johnson</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$7,50,300</td>
                          <td>25 Oct 2024</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Sent
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-15.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Daniel Martinez</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$9,99,999</td>
                          <td>18 Oct 2024</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Sent
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-39.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Charlotte Brown</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$87,650</td>
                          <td>22 Sep 2024</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Paid
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-21.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">William Parker</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td className="text-dark">$69,420</td>
                          <td>15 Sep 2024</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Sent
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* End card body */}
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Recent Invoices */}
            {/* Start Recent Estimates */}
            <div className="col-lg-6">
              <div className="card">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between gap-2 flex-wrap mb-3">
                    <h6 className="mb-1">Recent Estimates</h6>
                    <Link
                      to={all_routes.quotations}
                      className="btn btn-sm btn-dark mb-1"
                    >
                      View all
                    </Link>
                  </div>
                  <div className="table-responsive border table-nowrap">
                    <table className="table m-0">
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Expiry Date</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-22.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Olivia Harris</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>10 Mar 2020</td>
                          <td className="text-dark">$24,050</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Accepted
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-05.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">David Anderson</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>26 Feb 2025</td>
                          <td className="text-dark">$16,362</td>
                          <td>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              Expired
                              <i className="isax isax-slash ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-38.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Emma Lewis</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>18 Nov 2024</td>
                          <td className="text-dark">$1,45,355</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Sent
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-03.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Robert Thomas</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>31 Oct 2024</td>
                          <td className="text-dark">$35,000</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Accepted
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-24.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Isabella Scott</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>24 Oct 2024</td>
                          <td className="text-dark">$99,999</td>
                          <td>
                            <span className="badge badge-soft-warning badge-sm d-inline-flex align-items-center">
                              Expired
                              <i className="isax isax-slash ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-22.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Mia Thompson</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>28 Sep 2024</td>
                          <td className="text-dark">$1,27,900</td>
                          <td>
                            <span className="badge badge-soft-info badge-sm d-inline-flex align-items-center">
                              Sent
                              <i className="isax isax-timer ms-1" />
                            </span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <div className="d-flex align-items-center">
                              <Link
                                to="#"
                                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
                              >
                                <ImageWithBasePath
                                  src="assets/img/users/user-06.jpg"
                                  className="rounded-circle"
                                  alt="img"
                                />
                              </Link>
                              <div>
                                <h6 className="fs-14 fw-medium mb-0">
                                  <Link to="#">Amelia Robinson</Link>
                                </h6>
                              </div>
                            </div>
                          </td>
                          <td>21 Sep 2024</td>
                          <td className="text-dark">$39,280</td>
                          <td>
                            <span className="badge badge-soft-success badge-sm d-inline-flex align-items-center">
                              Accepted
                              <i className="isax isax-tick-circle ms-1" />
                            </span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                {/* End card body */}
              </div>
              {/* End card */}
            </div>
            {/* End col */}
            {/* End Recent Estimates */}
          </div>
          {/* End row */}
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

export default AdminDashboard2;
