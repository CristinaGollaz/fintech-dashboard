import { useState } from "react";
import { Link } from "react-router";
import { unitsListData } from "../../core/json/unitsListData";
import UnitsListModal from "./modal";
import Datatable from "../../core/common/dataTable/index";
import SearchInput from "../../core/common/dataTable/dataTableSearch";

const UnitsList = () => {
  const data = unitsListData;
  const columns = [
    {
      title: "Unit Name",
      dataIndex: "Unit_Name",
      render: (text: string) => (
        <h6 className="fs-14 fw-medium mb-0">{text}</h6>
      ),
      sorter: (a: any, b: any) => a.Unit_Name.length - b.Unit_Name.length,
    },
    {
      title: "Short Name",
      dataIndex: "Short_Name",
      sorter: (a: any, b: any) => a.Short_Name.length - b.Short_Name.length,
    },
    {
      title: "",
      render: () => (
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            defaultChecked
          />
        </div>
      ),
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
        {/* start container */}
        <div className="content content-two">
          {/* Start Breadcrumb */}
          <div className="d-flex d-block align-items-center justify-content-between flex-wrap gap-3 mb-3">
            <div>
              <h6>Units</h6>
            </div>
            <div className="d-flex my-xl-auto right-content align-items-center flex-wrap gap-2">
              <div>
                <Link
                  to="#"
                  className="btn btn-primary d-flex align-items-center"
                  data-bs-toggle="modal"
                  data-bs-target="#add_modal"
                >
                  <i className="isax isax-add-circle5 me-1" />
                  New Unit
                </Link>
              </div>
            </div>
          </div>
          {/* End Breadcrumb */}
          <div className="row">
            <div className="col-md-3">
              <div className="input-group mb-3">
                <SearchInput value={searchText} onChange={handleSearch} />
              </div>
            </div>{" "}
            {/* end col */}
          </div>{" "}
          {/* end row */}
          <Datatable
            columns={columns}
            dataSource={data}
            Selection={true}
            searchText={searchText}
          />
        </div>
        {/* end container */}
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

        <UnitsListModal />
    </>
  );
};

export default UnitsList;
