import { useState } from "react";
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import { packagesListData } from "../../core/json/packagesListData";
import PackagesModal from "./modal";
import Datatable from "../../core/common/dataTable/index";
import SearchInput from "../../core/common/dataTable/dataTableSearch";

const Packages = () => {
  const data = packagesListData;
  const columns = [
    {
      title: "Plan",
      dataIndex: "Plan",
      render: (text: string) => (
        <Link to="#" className="text-dark">
          {text}
        </Link>
      ),
      sorter: (a: any, b: any) => a.Plan.length - b.Plan.length,
    },
    {
      title: "Plan Type",
      dataIndex: "Plan_Type",
      sorter: (a: any, b: any) => a.Plan_Type.length - b.Plan_Type.length,
    },
    {
      title: "Total Subscribers",
      dataIndex: "Total_Subscribers",
      sorter: (a: any, b: any) =>
        a.Total_Subscribers.length - b.Total_Subscribers.length,
    },
    {
      title: "Amount",
      dataIndex: "Amount",
      sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
    },
    {
      title: "Created On",
      dataIndex: "Created_On",
      sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: string) => (
        <span className="badge badge-soft-success d-inline-flex align-items-center">
          {text}
          <i className="isax isax-tick-circle ms-1" />
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="fa-solid fa-ellipsis" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#edit_plans"
              >
                <i className="isax isax-edit me-2" />
                View
              </Link>
            </li>
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#delete_modal"
              >
                <i className="isax isax-trash me-2" />
                Delete
              </Link>
            </li>
          </ul>
        </div>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
  ];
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
        {/* Start Container */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-4">
            <div>
              <h6>Packages</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div className="me-2">
                <div className="d-flex align-items-center">
                  <Link
                    to={all_routes.packages}
                    className="btn btn-icon btn-sm active border rounded bg-primary text-white me-1"
                  >
                    <i className="isax isax-menu-1" />
                  </Link>
                  <Link
                    to={all_routes.packagesGrid}
                    className="btn btn-icon border rounded btn-sm"
                  >
                    <i className="isax isax-grid-2" />
                  </Link>
                </div>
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
              <div>
                <Link
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_plans"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Plan
                </Link>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}
          {/* start row */}
          <div className="row">
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-14 mb-1 text-truncate">Total Plans</p>
                      <h4 className="fs-16 fw-semibold">08</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-warning flex-shrink-0">
                      <i className="isax isax-box5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-14 mb-1 text-truncate">Active Plans</p>
                      <h4 className="fs-16 fw-semibold">07</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-success flex-shrink-0">
                      <i className="isax isax-box-tick5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-14 mb-1 text-truncate">Inactive Plans</p>
                      <h4 className="fs-16 fw-semibold">0</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-danger flex-shrink-0">
                      <i className="isax isax-box-remove5 fs-32" />
                    </span>
                  </div>
                </div>
                {/* end card body */}
              </div>
              {/* end card */}
            </div>
            {/* end col */}
            <div className="col-lg-3 col-md-6 d-flex">
              <div className="card flex-fill">
                <div className="card-body d-flex align-items-center justify-content-between">
                  <div className="d-flex align-items-center overflow-hidden">
                    <div>
                      <p className="fs-14 mb-1 text-truncate">
                        No Of Plan Types
                      </p>
                      <h4 className="fs-16 fw-semibold">04</h4>
                    </div>
                  </div>
                  <div>
                    <span className="avatar avatar-lg bg-info flex-shrink-0">
                      <i className="isax isax-box-25 fs-32" />
                    </span>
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
          <div className="mb-4">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="table-search d-flex align-items-center mb-0">
                  <div className="search-input">
                    <Link to="#" className="btn-searchset">
                      <i className="isax isax-search-normal fs-12" />
                    </Link>
                    <SearchInput value={searchText} onChange={handleSearch} />
                  </div>
                </div>
              </div>
              <div className="d-flex align-items-center flex-wrap gap-2">
                <div className="dropdown me-2">
                  <Link
                    to="#"
                    className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center fw-medium"
                    data-bs-toggle="dropdown"
                  >
                    <i className="isax isax-sort me-1" />
                    Sort By : <span className="fw-normal ms-1">Latest</span>
                  </Link>
                  <ul className="dropdown-menu  dropdown-menu-end">
                    <li>
                      <Link to="#" className="dropdown-item">
                        Latest
                      </Link>
                    </li>
                    <li>
                      <Link to="#" className="dropdown-item">
                        Oldest
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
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
        {/* End Container */}
        {/* Start Footer*/}
        <div className="footer d-sm-flex align-items-center justify-content-between bg-white py-2 px-4">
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

      <PackagesModal />
    </>
  );
};

export default Packages;
