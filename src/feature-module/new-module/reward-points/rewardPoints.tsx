import { useState } from "react";
import { Link } from "react-router";
import { RewardPointsListData } from "../../../core/json/rewardPointsListData";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { all_routes } from "../../router/all_routes";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";
import Datatable from "../../../core/common/dataTable";

const RewardPoints = () => {
  const data = RewardPointsListData;
  const columns = [
    {
      title: "Customer",
      dataIndex: "Customer",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <Link
            to={all_routes.rewardPointsDetails}
            className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
          >
            <ImageWithBasePath
              src={`assets/img/profiles/${record.img}`}
              className="rounded-circle"
              alt="img"
            />
          </Link>
          <div>
            <h6 className="fs-14 fw-medium mb-0">
              <Link to={all_routes.rewardPointsDetails}>{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Provider.length - b.Provider.length,
    },
    {
      title: "Phone",
      dataIndex: "Phone",
      sorter: (a: any, b: any) => a.Phone.length - b.Phone.length,
    },
    {
      title: "Total_Points",
      dataIndex: "Total_Points",
      sorter: (a: any, b: any) => a.Total_Points.length - b.Total_Points.length,
    },
    {
      title: "Points Used",
      dataIndex: "Points_Used",
      sorter: (a: any, b: any) => a.Points_Used.length - b.Points_Used.length,
    },
    {
      title: "Points Available",
      dataIndex: "Points_Available",
      sorter: (a: any, b: any) =>
        a.Points_Available.length - b.Points_Available.length,
    },
    {
      title: "Last Transaction",
      dataIndex: "Last_Transaction",
      sorter: (a: any, b: any) =>
        a.Last_Transaction.length - b.Last_Transaction.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: any) => (
        <span
          className={`badge  ${
            text === "Active" ? "badge-soft-success" : "badge-soft-danger"
          } d-inline-flex align-items-center`}
        >
          Active{" "}
          <i
            className={`isax  ${
              text === "Active" ? "isax-tick-circle" : "isax-close-circle"
            } ms-1`}
          ></i>
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      dataIndex: "Status",
      render: () => (
        <div className="action-time">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="isax isax-more" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to="#"
                className="dropdown-item d-flex align-items-center"
                data-bs-toggle="modal"
                data-bs-target="#edit_modal"
              >
                <i className="isax isax-edit me-2" />
                Edit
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
        <div className="content content-two">
          {/* Page Header */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Reward Points</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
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
              <div>
                <Link
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_modal"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  Add New
                </Link>
              </div>
            </div>
          </div>
          {/* End Page Header */}
          {/* Start Table Search */}
          <div className="mb-3">
            <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
              <div className="table-search d-flex align-items-center mb-0">
                <div className="search-input">
                  <Link to="#" className="btn-searchset">
                    <i className="isax isax-search-normal fs-12" />
                  </Link>
                  <SearchInput value={searchText} onChange={handleSearch} />
                </div>
              </div>
              <div className="dropdown">
                <Link
                  to="#"
                  className="dropdown-toggle btn btn-outline-white d-inline-flex align-items-center"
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
          {/* End Table Search */}
          {/* Start Table List */}
          <div className="table-responsive">
            <Datatable
              columns={columns}
              dataSource={data}
              Selection={true}
              searchText={searchText}
            />
          </div>
          {/* End Table List */}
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
        {/* Start Footer*/}
      </div>
      {/* ========================
			Start Page Content
		========================= */}
    </>
  );
};

export default RewardPoints;
