import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../../core/imageWithBasePath";
import { ShipmentListData } from "../../../core/json/shipmentListData";
import { all_routes } from "../../router/all_routes";
import Datatable from "../../../core/common/dataTable";
import SearchInput from "../../../core/common/dataTable/dataTableSearch";

const Shipment = () => {
  const data = ShipmentListData;
  const columns = [
    {
      title: "Shipment ID",
      dataIndex: "Shipment_ID",
      render: () => <Link to={all_routes.shipmentDetails}>SHIP00025</Link>,
      sorter: (a: any, b: any) => a.Shipment_ID.length - b.Shipment_ID.length,
    },
    {
      title: "Customer",
      dataIndex: "Customer",
      render: (text: string, record: any) => (
        <div className="d-flex align-items-center">
          <Link
            to="#"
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
              <Link to="#">{text}</Link>
            </h6>
          </div>
        </div>
      ),
      sorter: (a: any, b: any) => a.Customer.length - b.Customer.length,
    },
    {
      title: "Invoice ID",
      dataIndex: "Invoice_ID",
      sorter: (a: any, b: any) => a.Invoice_ID.length - b.Invoice_ID.length,
    },
    {
      title: "Shipment Date",
      dataIndex: "Shipment_Date",
      sorter: (a: any, b: any) =>
        a.Shipment_Date.length - b.Shipment_Date.length,
    },
    {
      title: "Carrier",
      dataIndex: "Carrier",
      sorter: (a: any, b: any) => a.Carrier.length - b.Carrier.length,
    },
    {
      title: "Tracking Number",
      dataIndex: "Tracking_Number",
      sorter: (a: any, b: any) =>
        a.Tracking_Number.length - b.Tracking_Number.length,
    },
    {
      title: "Status",
      dataIndex: "Status",
      render: (text: any) => (
        <span
          className={`badge  ${
            text === "Delivered"
              ? "badge-soft-success"
              : text === "Shipped"
              ? "badge-soft-primary"
              : text === "Pending"
              ? "badge=soft-warning"
              : "badge-soft-danger"
          }`}
        >
          Delivered
        </span>
      ),
      sorter: (a: any, b: any) => a.Status.length - b.Status.length,
    },
    {
      title: "",
      dataIndex: "Status",
      render: () => (
        <div className="action-item">
          <Link to="#" data-bs-toggle="dropdown">
            <i className="isax isax-more" />
          </Link>
          <ul className="dropdown-menu">
            <li>
              <Link
                to={all_routes.shipmentDetails}
                className="dropdown-item d-flex align-items-center"
              >
                <i className="isax isax-eye me-2" />
                View Details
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
            <h6>Shipment</h6>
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
      {/* Start Delete Modal  */}
      <div className="modal fade" id="delete_modal">
        <div className="modal-dialog modal-dialog-centered modal-sm">
          <div className="modal-content">
            <div className="modal-body text-center">
              <div className="mb-3">
                <img src="assets/img/icons/delete.svg" alt="img" />
              </div>
              <h6 className="mb-1">Delete Shipment</h6>
              <p className="mb-3">Are you sure, you want to delete shipment?</p>
              <div className="d-flex justify-content-center">
                <Link
                  to="#"
                  className="btn btn-outline-white me-3"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </Link>
                <Link to="shipment.html" className="btn btn-primary">
                  Yes, Delete
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* End Delete Modal  */}
    </>
  );
};

export default Shipment;
