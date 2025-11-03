
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { addCategory, DiscountType, Tax, Units } from "../../core/common/selectOption";
import CommonTextEditor from "../../core/common/textEditor";
import { all_routes } from "../router/all_routes";

const EditProduct = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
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
                          Project Image
                          <span className="text-danger ms-1">*</span>
                        </span>
                        <div className="d-flex align-items-center">
                          <div className="avatar avatar-xxl border border-dashed bg-light me-3 flex-shrink-0">
                            <div className="position-relative d-flex align-items-center">
                              <ImageWithBasePath
                                src="assets/img/products/product-05.jpg"
                                className="avatar avatar-xl "
                                alt=""
                              />
                              <Link
                                to="#"
                                className="rounded-trash trash-top d-flex align-items-center justify-content-center"
                              >
                                <i className="isax isax-trash" />
                              </Link>
                            </div>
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
                        Item Type <span className="text-danger">*</span>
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
                      <div className="row gx-3">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Name <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Adidas Ultraboost 22 Running Shoe"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Code <span className="text-danger">*</span>
                            </label>
                            <div className="position-relative">
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="PR345466"
                              />
                              <Link
                                to="#"
                                className="btn btn-sm btn-dark position-absolute end-0 top-0 bottom-0 mx-2 my-1 d-inline-flex align-items-center"
                              >
                                Generate
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Category <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={addCategory}
                                defaultValue={addCategory[5]}
                              />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Selling Price ($){" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={99}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Purchase Price ($){" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={108}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Quantity <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={98}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Units <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={Units}
                                defaultValue={Units[7]}
                              />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Discount Type{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={DiscountType}
                                defaultValue={DiscountType[1]}
                              />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Barcode <span className="text-danger">*</span>
                            </label>
                            <div className="position-relative">
                              <input
                                type="text"
                                className="form-control"
                                defaultValue="0129-4597"
                              />
                              <Link
                                to="#"
                                className="btn btn-sm btn-dark position-absolute end-0 top-0 bottom-0 mx-2 my-1 d-inline-flex align-items-center"
                              >
                                Generate
                              </Link>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Alert Quantity{" "}
                              <span className="text-danger">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={100}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Tax <span className="text-danger">*</span>
                            </label>
                            <CommonSelect
                                className="select"
                                options={Tax}
                                defaultValue={Tax[1]}
                              />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Product Description
                            </label>
                            <CommonTextEditor />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="mb-3 pb-3 border-bottom">
                            <label className="form-label">Gallery Images</label>
                            <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column mb-3">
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
                            <div className="d-flex align-items-center gap-3">
                              <div className="avatar avatar-xl border gallery-img p-1 ">
                                <ImageWithBasePath
                                  src="assets/img/products/product-10.jpg"
                                  alt=""
                                />
                                <Link
                                  to="#"
                                  className="rounded-trash gallery-trash d-flex align-items-center justify-content-center"
                                >
                                  <i className="isax isax-trash" />
                                </Link>
                              </div>
                              <div className="avatar avatar-xl border gallery-img p-1 ">
                                <ImageWithBasePath
                                  src="assets/img/products/product-11.jpg"
                                  alt=""
                                />
                                <Link
                                  to="#"
                                  className="rounded-trash gallery-trash d-flex align-items-center justify-content-center"
                                >
                                  <i className="isax isax-trash" />
                                </Link>
                              </div>
                              <div className="avatar avatar-xl border gallery-img p-1 ">
                                <ImageWithBasePath
                                  src="assets/img/products/product-12.jpg"
                                  alt=""
                                />
                                <Link
                                  to="#"
                                  className="rounded-trash gallery-trash d-flex align-items-center justify-content-center"
                                >
                                  <i className="isax isax-trash" />
                                </Link>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button type="button" className="btn btn-outline-white">
                          Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                          Save Changes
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
        {/* Footer*/}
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
        {/* /Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default EditProduct;
