import { useState } from "react";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { category } from "../../core/common/selectOption";
import TagInput from "../../core/common/Taginput";
import DefaultEditor from "react-simple-wysiwyg";
import { Link } from "react-router";
import ImageWithBasePath from "../../core/imageWithBasePath";
import { all_routes } from "../router/all_routes";

const EditBlog = () => {
  const [tags, setTags] = useState<string[]>(["Main", "Accounts"]);

  const handleTagsChange = (newTags: string[]) => {
    setTags(newTags);
  };
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start Content */}
        <div className="content">
          {/* start row */}
          <div className="row">
            <div className="col-md-10 mx-auto">
              <div>
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h6>
                    <Link to={all_routes.blogs}>
                      <i className="isax isax-arrow-left me-2" />
                      All Blogs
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
                    <h5 className="mb-3">Edit Blog</h5>
                    <form>
                      <div className="mb-3">
                        <h6 className=" mb-2">Basic Details</h6>
                      </div>
                      <div className="row gx-3">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Title<span className="text-danger ms-1">*</span>
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue="Small Businesses Automate Accounting"
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Category
                              <span className="text-danger ms-1">*</span>
                            </label>
                            <CommonSelect
                              options={category}
                              className="select"
                              defaultValue={category[0]}
                            />
                          </div>
                        </div>
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Tag<span className="text-danger ms-1">*</span>
                            </label>
                            <TagInput
                              initialTags={tags}
                              onTagsChange={handleTagsChange}
                            />
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Content<span className="text-danger ms-1">*</span>
                            </label>
                            <div className="editor">
                              <DefaultEditor />
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="mb-3 pb-3 border-bottom">
                            <label className="form-label">Images</label>
                            <div className="file-upload drag-file w-100 d-flex align-items-center justify-content-center flex-column">
                              <span className="upload-img d-block mb-2">
                                <i className="isax isax-folder-open text-primary fs-16" />
                              </span>
                              <p className="mb-0 text-gray-9">
                                Drop your files here or
                                <Link
                                  to="#"
                                  className="text-primary text-decoration-underline"
                                >
                                  browse
                                </Link>
                              </p>
                              <input type="file" accept="video/image" />
                              <p className="fs-13">Maximum size : 50 MB</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-lg-12">
                          <div className="row mb-3 border-bottom">
                            <div className="col-lg-4">
                              <div className="card">
                                <div className="card-body">
                                  <div className="d-flex align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                      <ImageWithBasePath
                                        src="assets/img/media/img-07.png"
                                        alt="img"
                                        className="avatar avatar-lg rounded me-2"
                                      />
                                      <div>
                                        <Link
                                          to="#"
                                          className="fs-14 fw-medium d-block"
                                        >
                                          Blog1.jpg
                                        </Link>
                                        <span className="fs-13">15.45 KB</span>
                                      </div>
                                    </div>
                                    <Link
                                      to="#"
                                      className="btn p-1 btn-light rounded-circle d-inline-flex align-items-center justify-content-center"
                                    >
                                      <i className="isax isax-trash" />
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-between">
                        <button type="button" className="btn btn-outline-white">
                          Cancel
                        </button>
                        <button type="button" className="btn btn-primary">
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
        {/* End Footer*/}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default EditBlog;
