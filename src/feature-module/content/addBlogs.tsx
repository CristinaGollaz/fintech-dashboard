import { Link } from "react-router";
import { all_routes } from "../router/all_routes";
import { blogCetagories } from "../../core/common/selectOption";
import CommonSelect from "../../core/common/common-select/commonSelect";
import { useState } from "react";
import TagInput from "../../core/common/Taginput";

const AddBlogs = () => {
   const [tags, setTags] = useState<string[]>(['Main', 'Accounts']);
  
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
                    <h5 className="mb-3">Add Blog</h5>
                    <form>
                      <div className="mb-3">
                        <h6 className=" mb-2">Basic Details</h6>
                      </div>
                      {/* start row */}
                      <div className="row gx-3">
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Title<span className="text-danger ms-1">*</span>
                            </label>
                            <input type="text" className="form-control" />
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
                              options={blogCetagories}
                              className="select"
                              defaultValue={blogCetagories[0]}
                            />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-4 col-md-6">
                          <div className="mb-3">
                            <label className="form-label">
                              Tag<span className="text-danger ms-1">*</span>
                            </label>
                            <TagInput initialTags={tags} onTagsChange={handleTagsChange} />
                          </div>
                        </div>
                        {/* end col */}
                        <div className="col-lg-12">
                          <div className="mb-3">
                            <label className="form-label">
                              Content<span className="text-danger ms-1">*</span>
                            </label>
                            <div className="editor" />
                          </div>
                        </div>
                        {/* end col */}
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

export default AddBlogs;
