
import { Link } from "react-router";

const PrivacyPolicy = () => {
  return (
    <>
      {/* ========================
			Start Page Content
		========================= */}
      <div className="page-wrapper">
        {/* Start conatiner */}
        <div className="content content-two">
          {/* start row */}
          <div className="row justify-content-center">
            <div className="col-lg-12">
              <div className="mb-3 border-bottom pb-3">
                <h6 className="mb-0">Privacy Policy</h6>
              </div>
              <div className="card mb-0">
                <div className="card-body">
                  <p className="mb-3">
                    At Kanakku, your privacy is important to us. This Privacy
                    Policy explains how we collect, use, disclose, and protect
                    the personal information you provide while using our
                    application or visiting our website. We are committed to
                    handling your data with transparency and integrity. Whether
                    you're managing finances, tracking expenses, or reviewing
                    reports, we ensure that your information remains secure and
                    confidential. We only collect data necessary to improve your
                    experience and provide essential services. By using Kanakku,
                    you agree to the practices outlined in this policy. Please
                    review it carefully to understand how your data is handled
                    and protected.
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    Information We Collect
                  </h6>
                  <p className="mb-2">
                    We may collect the following types of personal information :
                  </p>
                  <p className="mb-2 d-inline-flex align-items-center flex-wrap">
                    <i className="fa fa-circle fs-4 me-2" />
                    <span className="text-dark fw-medium me-1">
                      Personal Information :
                    </span>{" "}
                    Name, email address, phone number, and user credentials.
                  </p>
                  <p className="mb-2 d-inline-flex align-items-center flex-wrap">
                    <i className="fa fa-circle fs-4 me-2" />
                    <span className="text-dark fw-medium me-1">
                      Financial Data :
                    </span>{" "}
                    Bank details, transactions, invoices, payment information
                  </p>
                  <p className="mb-3 d-inline-flex align-items-center flex-wrap">
                    <i className="fa fa-circle fs-4 me-2" />
                    <span className="text-dark fw-medium me-1">
                      Usage Data :
                    </span>{" "}
                    App usage patterns, access times, and user activity logs.
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    How We Use Your Information
                  </h6>
                  <p className="mb-2">
                    We may use the information we collect to :
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Manage your Kanakku account securely with personalized
                    access and reliable service features.
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Handle financial transactions and generate accurate reports
                    for better money management.
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Enhance usability and ensure smooth performance across all
                    features and devices.
                  </p>
                  <p className="mb-3 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Notify you with important updates, special offers, and
                    timely customer support assistance.
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    Information Sharing and Disclosure
                  </h6>
                  <p className="mb-2">
                    We do not sell your data. We may share your information :
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    With trusted third-party service providers
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    For analytics and reporting (in anonymized form)
                  </p>
                  <p className="mb-3 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    If required by law or to protect rights
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">Data Security</h6>
                  <p className="mb-3">
                    We implement advanced encryption methods and
                    industry-standard security protocols to ensure your data
                    remains safe at all times. Our systems are designed to
                    protect against unauthorized access, data breaches, misuse,
                    or any form of malicious activity. We regularly update our
                    infrastructure and monitor for vulnerabilities to maintain a
                    secure environment for all user information stored within
                    Kanakku.
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    Cookies and Tracking
                  </h6>
                  <p className="mb-3">
                    We use cookies to improve the functionality of our platform
                    and provide you with a more personalized user experience.
                    Cookies help us analyze usage patterns, remember
                    preferences, and optimize performance. You have control over
                    these settings and can manage or disable cookies anytime
                    through your browser’s preferences or settings panel.
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    Your Privacy Rights
                  </h6>
                  <p className="mb-2">You may request to:</p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Access or correct your data
                  </p>
                  <p className="mb-2 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Delete your account
                  </p>
                  <p className="mb-3 d-flex align-items-center">
                    <i className="fa fa-circle fs-4 me-2" />
                    Opt out of communications
                  </p>
                  <h6 className="fs-16 fw-semibold mb-3">
                    Changes to This Policy
                  </h6>
                  <p>
                    We may update this policy periodically. Significant changes
                    will be notified via email or within the app.
                  </p>
                </div>{" "}
                {/* end card body */}
              </div>{" "}
              {/* end card */}
            </div>{" "}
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

export default PrivacyPolicy;
