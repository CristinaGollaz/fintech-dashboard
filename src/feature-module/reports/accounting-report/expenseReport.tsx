import { useState } from "react";
import ReactApexChart from "react-apexcharts";
import { Link } from "react-router";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import { ExpenseReportData } from "../../../core/json/expenseReportData";
import Datatable from "../../../core/common/dataTable";
import PredefinedDatePicker from "../../../core/common/datePicker";
import { Slider } from "antd";

const ExpenseReport = () => {
  const data = ExpenseReportData;
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      render: (text: string) => (
        <Link to="#" className="link-default">
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.ID.length - b.ID.length,
    },
    {
      title: "Date",
      dataIndex: "Date",
      sorter: (a: any, b: any) => a.Date.length - b.Date.length,
    },
    {
      title: "Reference Number",
      dataIndex: "Reference_Number",
      sorter: (a: any, b: any) =>
        a.Reference_Number.length - b.Reference_Number.length,
    },
    {
      title: "Description",
      dataIndex: "Description",
      sorter: (a: any, b: any) => a.Description.length - b.Description.length,
    },
    {
      title: "Attachment",
      dataIndex: "Attachment",
      render: () => (
        <span className="badge badge-soft-light d-inline-flex align-items-center text-dark">
          <i className="isax isax-document-text5" />
        </span>
      ),
      sorter: (a: any, b: any) => a.Attachment.length - b.Attachment.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Payment Mode",
      dataIndex: "Payment_Mode",
      render: (text: string) => <p className="text-dark">{text}</p>,
      sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span
          className={`badge 
                ${
                  text === "Paid"
                    ? "badge-soft-success"
                    : text === "Pending"
                    ? "badge-soft-warning"
                    : "badge-soft-danger"
                } d-inline-flex align-items-center`}
        >
          {text}{" "}
          <i
            className={`isax 
                    ${
                      text === "Paid"
                        ? "isax-tick-circle"
                        : text === "Pending"
                        ? "isax-timer"
                        : "isax-close-circle"
                    } 
                    ms-1`}
          />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];

  const [radialChart10] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#7539FF", "#EFEEFF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "60%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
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

  const [radialChart7] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#27AE60", "#EFEEFF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "60%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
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

  const [radialChart8] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#E2B93B", "#EFEEFF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "60%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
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

  const [radialChart9] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#EF1E1E", "#EFEEFF"],
    legend: {
      show: false,
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      show: false,
    },
    plotOptions: {
      pie: {
        expandOnClick: false,
        donut: {
          size: "60%", // Adjust for better inner circle spacing
          labels: {
            show: true,
            name: {
              show: false,
            },
            value: {
              show: true,
              fontSize: "10px", // Small font to fit the size
              fontWeight: 600,
              offsetY: 0,
              color: "#7539FF",
              formatter: function () {
                return "75%"; // or any other center label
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

  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6 className="mb-0">Expense Report</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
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
            </div>
          </div>
          {/* End Page Header */}
          {/* start row */}
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Total Expense</p>
                      <h6 className="fs-16 fw-semibold mb-0">$750,000</h6>
                    </div>
                    <div>
                      <ReactApexChart
                        className="chart-set"
                        id="radial-chart10"
                        options={radialChart10}
                        series={radialChart10.series}
                        type="donut"
                        height={49}
                      />
                    </div>
                  </div>
                  <div className="bg-light py-2 px-3 rounded">
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        5.62%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Approved Expense</p>
                      <h6 className="fs-16 fw-semibold mb-0">$550,000</h6>
                    </div>
                    <div>
                      <ReactApexChart
                        className="chart-set"
                        id="radial-chart7"
                        options={radialChart7}
                        series={radialChart7.series}
                        type="donut"
                        height={49}
                      />
                    </div>
                  </div>
                  <div className="bg-light py-2 px-3 rounded">
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        11.4%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Pending Expense</p>
                      <h6 className="fs-16 fw-semibold mb-0">$150,000</h6>
                    </div>
                    <div>
                      <ReactApexChart
                        className="chart-set"
                        id="radial-chart8"
                        options={radialChart8}
                        series={radialChart8.series}
                        type="donut"
                        height={49}
                      />
                    </div>
                  </div>
                  <div className="bg-light py-2 px-3 rounded">
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        8.12%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <div>
                      <p className="mb-1">Rejected Expense</p>
                      <h6 className="fs-16 fw-semibold mb-0">$50,000</h6>
                    </div>
                    <div>
                      <ReactApexChart
                        className="chart-set"
                        id="radial-chart9"
                        options={radialChart9}
                        series={radialChart9.series}
                        type="donut"
                        height={49}
                      />
                    </div>
                  </div>
                  <div className="bg-light py-2 px-3 rounded">
                    <p className="fs-13 mb-0">
                      <span className="text-success">
                        <i className="isax isax-send text-success me-1" />
                        7.45%
                      </span>{" "}
                      from last month
                    </p>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
          {/* Start Table Search */}
          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center gap-2 flex-wrap">
                <div className="table-search d-flex align-items-center mb-0">
                  <div className="search-input">
                    <Link to="#" className="btn-searchset">
                      <i className="isax isax-search-normal fs-12" />
                    </Link>
                    <SearchInput value={searchText} onChange={handleSearch} />
                  </div>
                </div>
                <div
                  id="reportrange"
                  className="reportrange-picker d-flex align-items-center"
                >
                  <i className="isax isax-calendar text-gray-5 fs-14 me-1" />
                  <PredefinedDatePicker />
                </div>
                <Link
                  className="btn btn-outline-white fw-normal d-inline-flex align-items-center"
                  to="#"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#customcanvas"
                >
                  <i className="isax isax-filter me-1" />
                  Filter
                </Link>
              </div>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="dropdown">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                  >
                    <i className="isax isax-grid-3 me-1" />
                    Column
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu">
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Date</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Reference Number</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Description</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Amount</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span>Payment Mode</span>
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item d-flex align-items-center form-switch">
                        <i className="fa-solid fa-grip-vertical me-3 text-default" />
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
                        />
                        <span>Status</span>
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Filter Info */}
            <div className="align-items-center gap-2 flex-wrap filter-info mt-3">
              <h6 className="fs-13 fw-semibold">Filters</h6>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  2
                </span>
                Status Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <Link
                to="#"
                className="link-danger fw-medium text-decoration-underline ms-md-1"
              >
                Clear All
              </Link>
            </div>
            {/* /Filter Info */}
          </div>
          {/* End Table Search */}
          {/* start Table List */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* End Table List */}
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
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}

      {/* Start Filter */}
      <div
        className="offcanvas offcanvas-offset offcanvas-end"
        tabIndex={-1}
        id="customcanvas"
      >
        <div className="offcanvas-header d-block pb-0">
          <div className="border-bottom d-flex align-items-center justify-content-between pb-3">
            <h6 className="offcanvas-title">Filter</h6>
            <button
              type="button"
              className="btn-close btn-close-modal custom-btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            >
              <i className="fa-solid fa-x" />
            </button>
          </div>
        </div>
        <div className="offcanvas-body pt-3">
          <form action="#">
            <div className="mb-3">
              <label htmlFor="dateRangePicker" className="form-label">
                Date Range
              </label>
              <div className="input-group position-relative form-control rounded-end">
                <PredefinedDatePicker />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Amount</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="filter-range">
                    <Slider
                      range
                      min={0}
                      max={1000}
                      defaultValue={[200, 800]}
                    />
                    <p>
                      Range : <span className="text-gray-9">$200 - $5695</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Payment Mode</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <div className="mb-3">
                    <div className="input-icon-start position-relative">
                      <span className="input-icon-addon fs-12">
                        <i className="isax isax-search-normal" />
                      </span>
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        placeholder="Search"
                      />
                    </div>
                  </div>
                  <ul className="mb-3">
                    <li className="d-flex align-items-center justify-content-between mb-3">
                      <label className="d-inline-flex align-items-center text-gray-9">
                        <input
                          className="form-check-input select-all m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Select All
                      </label>
                      <Link
                        to="#"
                        className="link-danger fw-medium text-decoration-underline"
                      >
                        Reset
                      </Link>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cash
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Cheque
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Bank Transfer
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Paypal
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />{" "}
                        Stripe
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label">Status</label>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-lg bg-light  d-flex align-items-center justify-content-start fs-13 fw-normal border"
                  data-bs-toggle="dropdown"
                  data-bs-auto-close="outside"
                  aria-expanded="true"
                >
                  Select
                </Link>
                <div className="dropdown-menu shadow-lg w-100 dropdown-info">
                  <ul className="mb-3">
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-success me-1" />
                        Paid
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-warning me-1" />
                        Pending
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <i className="fa-solid fa-circle fs-6 text-danger me-1" />
                        Cancelled
                      </label>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="offcanvas-footer">
              <div className="row g-2">
                <div className="col-6">
                  <Link to="#" className="btn btn-outline-white w-100">
                    Reset
                  </Link>
                </div>
                <div className="col-6">
                  <button
                    data-bs-dismiss="offcanvas"
                    className="btn btn-primary w-100"
                    id="filter-submit"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
      {/* End Filter */}
    </>
  );
};

export default ExpenseReport;
