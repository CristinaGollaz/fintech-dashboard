import DefaultEditor from "react-simple-wysiwyg";
import SettingsSidebar from "../settingsSidebar";
import { useState } from "react";
import TagInput from "../../../core/common/Taginput";
import { Link } from "react-router";

const SeoSetup = () => {
  const [tags, setTags] = useState<string[]>(['Tag 1', 'Tag 2']);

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
          <div className="row justify-content-center">
            <div className="col-xl-12">
              {/* start row */}
              <div className="row settings-wrapper d-flex">
                <SettingsSidebar />
                {/* end col */}
                <div className="col-xl-9 col-lg-8">
                  <div className="mb-3 pb-3 border-bottom">
                    <h6 className="fw-bold mb-0">SEO Setup</h6>
                  </div>
                  <form>
                    <div className="mb-3 border-bottom">
                      <h6 className="fw-semibold fs-16 mb-3">
                        SEO Setup - Site Meta
                      </h6>
                      <div className="mb-3">
                        <label className="form-label">
                          Meta Title<span className="text-danger ms-1">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">
                          Site Description
                          <span className="text-danger ms-1">*</span>
                        </label>
                        <div className="editor">
                            <DefaultEditor/>
                        </div>
                      </div>
                      <div className="mb-3 pb-3 border-bottom">
                        <label className="form-label">
                          Keywords<span className="text-danger ms-1">*</span>
                        </label>
                        <TagInput initialTags={tags} onTagsChange={handleTagsChange} />
                        <span className="fs-13 mt-1 d-flex">
                          Enter value separated by comma
                        </span>
                      </div>
                      <h6 className="fw-bold fs-16 mb-3">
                        SEO Setup - OG Meta
                      </h6>
                      <div className="mb-3">
                        <label className="form-label">
                          Meta Image <span className="text-danger">*</span>
                        </label>
                        <div className="d-flex align-items-center flex-wrap row-gap-3 mb-3">
                          <div className="d-flex align-items-center bg-light justify-content-center avatar avatar-xxl border me-3 flex-shrink-0 text-dark frames">
                            <i className="isax isax-image text-gray-4 fs-12" />
                          </div>
                          <div className="profile-upload">
                            <div className="profile-uploader d-flex align-items-center">
                              <div className="drag-upload-btn btn btn-md btn-primary">
                                <i className="isax isax-image fs-14 me-1" />{" "}
                                Upload Image
                                <input
                                  type="file"
                                  className="form-control image-sign"
                                  multiple
                                />
                              </div>
                            </div>
                            <div className="mt-2">
                              <p className="fs-12">
                                JPG or PNG format, not exceeding 5MB.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">
                          Meta Title<span className="text-danger ms-1">*</span>
                        </label>
                        <input type="text" className="form-control" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">
                          Site Description
                          <span className="text-danger ms-1">*</span>
                        </label>
                        <div className="editor" />
                      </div>
                      <div className="mb-3">
                        <label className="form-label">
                          Keywords<span className="text-danger ms-1">*</span>
                        </label>
                        <input
                          className="input-tags form-control"
                          id="inputBox1"
                          type="text"
                          data-role="tagsinput"
                          name="specialist"
                          defaultValue="Test"
                        />
                        <span className="fs-13 mt-1 d-flex">
                          Enter value separated by comma
                        </span>
                      </div>
                    </div>
                    <div className="mb-3">
                      <div className="d-flex justify-content-between">
                        <Link
                          to="#"
                          className="btn btn-outline-white me-3"
                          data-bs-dismiss="modal"
                        >
                          Cancel
                        </Link>
                        <button type="submit" className="btn btn-primary">
                          Save Changes
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
                {/* end col */}
              </div>
              {/* end row */}
            </div>
            {/* end col */}
          </div>
          {/* end row */}
        </div>
        {/* End Content */}
        {/* Start Footer */}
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
        {/* End Footer */}
      </div>
      {/* ========================
			End Page Content
		========================= */}
    </>
  );
};

export default SeoSetup;
