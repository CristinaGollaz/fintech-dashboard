import { useState } from "react";
import SettingsSidebar from "../settingsSidebar";
import { Link } from "react-router";
import TagInput from "../../../core/common/Taginput";

const Cronjob = () => {
    const [tags, setTags] = useState<string[]>(['1 Day', '1 hour']);
      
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
            <div className="col-lg-12 mx-auto">
              {/* start row */}
              <div className="row settings-wrapper">
                {/* Start settings sidebar */}
                <SettingsSidebar />
                {/* End settings sidebar */}
                <div className="col-xl-9 col-lg-8">
                  <form>
                    <div className="pb-3 border-bottom mb-3">
                      <h6 className="mb-0">Cronjob</h6>
                    </div>
                    <div className="mb-3">
                      <div className="row align-items-center mb-3">
                        <div className="col-md-4">
                          <p className="text-dark fw-medium">Cronjob Link</p>
                        </div>
                        <div className="col-md-8">
                          <input
                            type="text"
                            className="form-control"
                            defaultValue="https://example.com/cronjob"
                          />
                        </div>
                      </div>
                      <div className="row align-items-center">
                        <div className="col-md-4">
                          <p className="text-dark fw-medium">
                            Execution Interval
                          </p>
                        </div>
                        <div className="col-md-8">
                            <div className="form-control">
                                <TagInput initialTags={tags} onTagsChange={handleTagsChange} />
                            </div>
                        </div>
                      </div>
                    </div>
                    <div className="d-flex align-items-center justify-content-between border-top pt-4">
                      <Link
                        to="#"
                        className="btn btn-outline-white"
                      >
                        Cancel
                      </Link>
                      <Link to="#" className="btn btn-primary">
                        Save Changes
                      </Link>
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

export default Cronjob;
