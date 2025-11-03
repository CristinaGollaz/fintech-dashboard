import { useState } from "react";
import { Link } from "react-router";
import { purchasesOrderReportData } from "../../../core/json/purchaseOrderReportData";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import Datatable from "../../../core/common/dataTable";
import Chart from "react-apexcharts";
import { DatePicker, Slider } from "antd";
import PredefinedDatePicker from "../../../core/common/datePicker";

const PurchaseOrdersReport = () => {
  const data = purchasesOrderReportData;
  const columns = [
    {
      title: "ID",
      dataIndex: "ID",
      render: (text: string) => (
        <Link to="#" className="text-default">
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
      title: "Vendor",
      dataIndex: "Vendor",
      render: (text: string, render: any) => (
        <div className="d-flex align-items-center">
          <Link
            to="#"
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
          >
            <ImageWithBasePath
              src={`assets/img/reports/${render.img}`}
              className="rounded-circle"
              alt="img"
            />
          </Link>
          <div>
            <h6 className="fs-14 fw-medium mb-0">
              <Link to="#">{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Vendor.length - b.Vendor.length,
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
          className={`badge ${
            text === "Paid"
              ? "badge-soft-success"
              : text === "Pending"
              ? "badge-soft-warning"
              : "badge-soft-danger"
          }  d-inline-flex align-items-center`}
        >
          {text}{" "}
          <i
            className={`isax ${
              text === "Paid"
                ? "isax-tick-circle"
                : text === "Pending"
                ? "isax-timer"
                : "isax-close-circle"
            } ms-1`}
          />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
  const [searchText, setSearchText] = useState<string>("");

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const [radialchart3] = useState<any>({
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
          size: "80%", // Adjust for better inner circle spacing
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
  const [radialchart4] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#27AE60", "#E9F7EF"],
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
          size: "80%", // Adjust for better inner circle spacing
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
  const [radialchart5] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#E2B93B", "#FCF8EB"],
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
          size: "80%", // Adjust for better inner circle spacing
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
  const [radialchart6] = useState<any>({
    chart: {
      type: "donut",
      height: 49,
      width: 49,
    },
    series: [75, 25], // Adjust this for progress percentage
    labels: ["Completed", "Remaining"],
    colors: ["#EF1E1E", "#FDE9E9"],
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
          size: "80%", // Adjust for better inner circle spacing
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

  const getModalContainer = () => {
    const modalElement = document.getElementById("modal-datepicker");
    return modalElement ? modalElement : document.body; // Fallback to document.body if modalElement is null
  };

  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container  */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6 className="mb-0">Purchase Orders Report</h6>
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
          {/* End Breadcrumb */}
          {/* start row */}
          <div className="row">
            <div className="col-xl-3 col-lg-4 col-md-6">
              <div className="card position-relative">
                <div className="card-body">
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1 text-truncate">
                        Total Purchase Orders
                      </p>
                      <h6 className="fs-16 fw-semibold mb-0">280</h6>
                    </div>
                    <div>
                      <div className="chart-set" id="radial-chart3">
                        <Chart
                          options={radialchart3}
                          series={radialchart3.series}
                          type="donut"
                          width={70}
                          height={46}
                        />
                      </div>
                    </div>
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
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1 text-truncate"> Completed Orders</p>
                      <h6 className="fs-16 fw-semibold mb-0">240</h6>
                    </div>
                    <div>
                      <div className="chart-set" id="radial-chart4">
                        <Chart
                          options={radialchart4}
                          series={radialchart4.series}
                          type="donut"
                          width={70}
                          height={46}
                        />
                      </div>
                    </div>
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
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1 text-truncate"> Pending Orders</p>
                      <h6 className="fs-16 fw-semibold mb-0">30</h6>
                    </div>
                    <div>
                      <div className="chart-set" id="radial-chart5">
                        <Chart
                          options={radialchart5}
                          series={radialchart5.series}
                          type="donut"
                          width={70}
                          height={46}
                        />
                      </div>
                    </div>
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
                  <div className="d-flex align-items-center justify-content-between">
                    <div>
                      <p className="mb-1 text-truncate">Cancelled Orders</p>
                      <h6 className="fs-16 fw-semibold mb-0">10</h6>
                    </div>
                    <div>
                      <div className="chart-set" id="radial-chart6">
                        <Chart
                          options={radialchart6}
                          series={radialchart6.series}
                          type="donut"
                          width={70}
                          height={46}
                        />
                      </div>
                    </div>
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
                        <span>ID</span>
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
                        <span>Vendor</span>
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
                  5
                </span>
                Vendors Selected
                <span className="ms-1 tag-close">
                  <i className="fa-solid fa-x fs-10" />
                </span>
              </span>
              <span className="tag bg-light border rounded-1 fs-12 text-dark badge">
                <span className="num-count d-inline-flex align-items-center justify-content-center bg-success fs-10 me-1">
                  1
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
          {/* Start Table List */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
          {/* End Table List */}
        </div>
        {/* End Container  */}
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
              className="btn-close custom-btn-close"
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
              <label className="form-label">Vendor</label>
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
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/reports/avatar-01.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Emma Rose
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/reports/avatar-02.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Ethan James
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/reports/avatar-03.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Olivia Grace
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                        />
                        <span className="avatar avatar-sm rounded-circle me-2">
                          <ImageWithBasePath
                            src="assets/img/reports/avatar-04.jpg"
                            className="flex-shrink-0 rounded-circle"
                            alt="img"
                          />
                        </span>
                        Liam Michael
                      </label>
                    </li>
                  </ul>
                  <div className="row g-2">
                    <div className="col-6">
                      <Link
                        to="#"
                        className="btn btn-outline-white w-100 close-filter"
                      >
                        Cancel
                      </Link>
                    </div>
                    <div className="col-6">
                      <Link to="#" className="btn btn-primary w-100">
                        Select
                      </Link>
                    </div>
                  </div>
                </div>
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
                      Range : <span className="text-gray-9"> $200 - $5695</span>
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
                  <ul className="mb-3">
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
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
                        Check
                      </label>
                    </li>
                    <li>
                      <label className="dropdown-item px-2 d-flex align-items-center text-dark">
                        <input
                          className="form-check-input m-0 me-2"
                          type="checkbox"
                          defaultChecked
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
              <label htmlFor="dateRangePicker" className="form-label">
                Date Range
              </label>
              <div className="input-group position-relative">
                <DatePicker
                  className="form-control datetimepicker"
                  format={{
                    format: "DD-MM-YYYY",
                    type: "mask",
                  }}
                  getPopupContainer={getModalContainer}
                  placeholder="DD-MM-YYYY"
                  suffixIcon={null}
                />
                <span className="input-icon-addon fs-16 text-gray-9">
                  <i className="isax isax-calendar-2" />
                </span>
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
                          defaultChecked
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
                          defaultChecked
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

export default PurchaseOrdersReport;
