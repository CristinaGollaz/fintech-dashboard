
import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { addCategory, DiscountType, Tax, Units } from "../../core/common/selectOption";
import CommonTextEditor from "../../core/common/textEditor";

const AddProduct = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Container */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-md-10 mx-auto">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6>
                    <Link to={all_routes.products}>
                      <i className="isax isax-arrow-left me-2" />
                      Products
                    </Link>
                  </h6>
                  <Link
                    to="#"
                    className="btn btn-outline-white d-inline-flex align-items-center"
                  >
                    <i className="isax isax-eye me-1" />
                    Preview
                  </Link>
                </div>
                <div className="card">
                  <div className="card-body">
                    <h6 className="mb-3">Basic Details</h6>
                    <form>
                      <div className="mb-3">
                        <span className="text-gray-9 fw-bold mb-2 d-flex">
                          Product Image
                          <span className="text-danger ms-1">*</span>
                        </span>
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                            <i className="isax isax-image text-primary fs-24" />
                          </div>
                          <div className="d-inline-flex flex-column align-items-start">
                            <div className="drag-upload-btn btn btn-sm btn-primary position-relative mb-2">
                              <i className="isax isax-image me-1" />
                              Upload Image
                              <input
                                type="file"
                                className="form-control image-sign"
                                multiple
                              />
                            </div>
                            <span className="text-gray-9 fs-12">
                              JPG or PNG format, not exceeding 5MB.
                            </span>
                          </div>
                        </div>
                      </div>
                      <label className="form-label">
                        Item Type<span className="text-danger ms-1">*</span>
                      </label>
                      <div className="d-flex align-items-center mb-3">
                        <div className="form-check me-3">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="Radio"
                            id="Radio-sm-1"
                            defaultChecked
                          />
                          <label
                            className="form-check-label"
                            htmlFor="Radio-sm-1"
                          >
                            Product
                          </label>
                        </div>
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="radio"
                            name="Radio"
                            id="Radio-sm-2"
                          />
                          <label
                            className="form-check-label"
                            htmlFor="Radio-sm-2"
                          >
                            Service
                          </label>
                        </div>
                      </div>
                      {/* start row */}
                      <div className="row gx-3">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Name<span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Code<span className="text-danger ms-1">*</span>
                            </label>
                            <div className="position-relative">
                              <input type="text" className="form-control" />
                              <Link
                                to="#"
                                className="btn btn-sm btn-dark position-absolute end-0 top-0 bottom-0 mx-2 my-1 d-inline-flex align-items-center"
                              >
                                Generate
                              </Link>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Category
                              <span className="text-danger ms-1">*</span>
                            </label>
                              <CommonSelect
                                className="select"
                                options={addCategory}
                                defaultValue={addCategory[0]}
                              />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Selling Price
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Purchase Price
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Quantity
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Units<span className="text-danger ms-1">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={Units}
                                defaultValue={Units[0]}
                              />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Discount Type
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={DiscountType}
                                defaultValue={DiscountType[0]}
                              />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Barcode<span className="text-danger ms-1">*</span>
                            </label>
                            <div className="position-relative">
                              <input type="text" className="form-control" />
                              <Link
                                to="#"
                                className="btn btn-sm btn-dark position-absolute end-0 top-0 bottom-0 mx-2 my-1 d-inline-flex align-items-center"
                              >
                                Generate
                              </Link>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Alert Quantity
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Tax<span className="text-danger ms-1">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={Tax}
                                defaultValue={Tax[0]}
                              />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Product Description
                            </label>
                            <CommonTextEditor />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-12">
                          <div className="mb-3 pb-3 border-bottom">
                            <label className="form-label">Gallery Images</label>
                            <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column">
                              <span className="upload-img d-block mb-2">
                                <i className="isax isax-image text-primary" />
                              </span>
                              <p className="mb-0 text-gray-9 fw-semibold">
                                Drop Your Files or{" "}
                                <Link
                                  to="#"
                                  className="text-primary text-decoration-underline"
                                >
                                  Browse
                                </Link>
                              </p>
                              <input type="file" accept="video/image" />
                              <p className="fs-13">
                                Max Upload Size 800x800px. PNG / JPEG file,
                                Maximum Upload size 5MB
                              </p>
                            </div>
                          </div>
                        </div>
                        {/* end col */}
                      </div>
                      {/* end row */}
                      <div className="d-flex align-items-center justify-content-between">
                        <button type="button" className="btn btn-outline-white">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Create New
                        </button>
                      </div>
                    </form>
                  </div>
                  {/* end card body */}
                </div>
                {/* end card */}
              </div>
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* container */}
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

export default AddProduct;
