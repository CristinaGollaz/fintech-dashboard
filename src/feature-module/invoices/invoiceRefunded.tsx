import { useState } from "react";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { InvoiceRefundedData } from "../../core/json/invoiceRefundedData";
import { all_routes } from "../router/all_routes";
import Datatable from "../../core/common/dataTable/index";

const InvoiceRefunded = () => {
     const data = InvoiceRefundedData;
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
          title: "Customer",
          dataIndex: "Customer",
          render: (text: string, record: any) => (
            <div className="d-flex align-items-center">
              <Link
                to="#"
                className="avatar avatar-sm rounded-circle me-2 flex-shrink-0"
              >
                <ImageWithBasePath
                  src={`assets/img/profiles/${record.Image}`}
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
          title: "Created On",
          dataIndex: "Created_On",
          sorter: (a: any, b: any) => a.Created_On.length - b.Created_On.length,
        },
        {
          title: "Amount",
          dataIndex: "Amount",
          render: (text: string) => (
            <Link to="#" className="link-default">
              {text}
            </Link>
          ),
          sorter: (a: any, b: any) => a.Amount.length - b.Amount.length,
        },
        {
          title: "Paid",
          dataIndex: "Paid",
          sorter: (a: any, b: any) => a.Paid.length - b.Paid.length,
        },
        {
          title: "Status",
          dataIndex: "Status",
          render: (text: string) => (
            <span className="badge badge-soft-success d-inline-flex align-items-center">
                  {text}
                  <i className="isax isax-money-3 ms-1" />
                </span>
          ),
          sorter: (a: any, b: any) => a.Status.length - b.Status.length,
        },
        {
          title: "Payment Mode",
          dataIndex: "Payment_Mode",
          render: (text: string) => <div className="text-dark">{text}</div>,
          sorter: (a: any, b: any) => a.Payment_Mode.length - b.Payment_Mode.length,
        },
        {
          title: "Due Date",
          dataIndex: "Due_Date",
          sorter: (a: any, b: any) => a.Due_Date.length - b.Due_Date.length,
        },
        {
          title: "",
          render: () => (
            <div className="action-item">
              <Link to="#" data-bs-toggle="dropdown">
                <i className="fa-solid fa-ellipsis-vertical" />
              </Link>
              <ul className="dropdown-menu">
                <li>
                  <Link
                    to={all_routes.editInvoice}
                    className="dropdown-item d-flex align-items-center"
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
                <li>
                  <Link to="#" className="dropdown-item d-flex align-items-center">
                    <i className="isax isax-send-2 me-2" />
                    Resend
                  </Link>
                </li>
                <li>
                  <Link to="#" className="dropdown-item d-flex align-items-center">
                    <i className="isax isax-document-download me-2" />
                    Download Invoices as PDF
                  </Link>
                </li>
                <li>
                  <Link to="#" className="dropdown-item d-flex align-items-center">
                    <i className="isax isax-convert me-2" />
                    Convert to Sales Return
                  </Link>
                </li>
                <li>
                  <Link to="#" className="dropdown-item d-flex align-items-center">
                    <i className="isax isax-copy me-2" />
                    Clone as Invoice
                  </Link>
                </li>
              </ul>
            </div>
          ),
        },
      ];
      const [searchText] = useState<string>("");
        
          // const handleSearch = (value: string) => {
          //   setSearchText(value);
          // };
  return (
    <>
      <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
    </>
  );
};

export default InvoiceRefunded;
