import { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { all_routes } from "../router/all_routes";

const SettingsSidebar = () => {
  const location = useLocation();
  const [activePrefix, setActivePrefix] = useState<string | null>(null);

  const isActive = (path: string) => location.pathname === path;

  const handleMenuClick = (prefix: string) => {
    setActivePrefix((prev) => (prev === prefix ? null : prefix));
  };

  const isParentActive = (prefix: string, childRoutes: string[]) => {
    return childRoutes.some((route) => isActive(route)) || activePrefix === prefix;
  };

  return (
    <>
      {/* Start settings sidebar */}
      <div className="col-xl-3 col-lg-4">
        <div className="card settings-card">
          <div className="card-header">
            <h6 className="mb-0">Settings</h6>
          </div>
          <div className="card-body">
            <div className="sidebars settings-sidebar">
              <div className="sidebar-inner">
                <div className="sidebar-menu p-0">
                  <ul>
                    <li
                      className={`submenu-open ${
                        isParentActive("/general-settings", [
                          all_routes.accountSettings,
                          all_routes.securitySettings,
                          all_routes.plansBillings,
                          all_routes.notificationsSettings,
                          all_routes.integrationsSettings,
                        ])
                          ? "active subdrop"
                          : ""
                      }`}
                    >
                      <ul>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/general-settings")}
                            className={`${
                              isParentActive("/general-settings", [
                                all_routes.accountSettings,
                                all_routes.securitySettings,
                                all_routes.plansBillings,
                                all_routes.notificationsSettings,
                                all_routes.integrationsSettings,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-setting-2 fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                              General Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.accountSettings}
                                className={
                                  isActive(all_routes.accountSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Account Settings
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.securitySettings}
                                className={
                                  isActive(all_routes.securitySettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Security
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.plansBillings}
                                className={
                                  isActive(all_routes.plansBillings) ? "active" : ""
                                }
                              >
                                Plans &amp; Billing
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.notificationsSettings}
                                className={
                                  isActive(all_routes.notificationsSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Notifications
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.integrationsSettings}
                                className={
                                  isActive(all_routes.integrationsSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Integrations
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/website-settings")}
                            className={`${
                              isParentActive("/website-settings", [
                                all_routes.companySettings,
                                all_routes.localizationSettings,
                                all_routes.prefixesSettings,
                                all_routes.preferenceSettings,
                                all_routes.seoSetup,
                                all_routes.languageSettings,
                                all_routes.maintenanceMode,
                                all_routes.authenticationSettings,
                                all_routes.aiConfiguration,
                                all_routes.appearanceSettings,
                                all_routes.pluginManager,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-global fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                              Website Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.companySettings}
                                className={
                                  isActive(all_routes.companySettings) ? "active" : ""
                                }
                              >
                                Company Settings
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.localizationSettings}
                                className={
                                  isActive(all_routes.localizationSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Localization
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.prefixesSettings}
                                className={
                                  isActive(all_routes.prefixesSettings) ? "active" : ""
                                }
                              >
                                Prefixes
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.preferenceSettings}
                                className={
                                  isActive(all_routes.preferenceSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Preference
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.seoSetup}
                                className={
                                  isActive(all_routes.seoSetup) ? "active" : ""
                                }
                              >
                                SEO Setup
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.languageSettings}
                                className={
                                  isActive(all_routes.languageSettings) ? "active" : ""
                                }
                              >
                                Language
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.maintenanceMode}
                                className={
                                  isActive(all_routes.maintenanceMode) ? "active" : ""
                                }
                              >
                                Maintenance Mode
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.authenticationSettings}
                                className={
                                  isActive(all_routes.authenticationSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Authentication
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.aiConfiguration}
                                className={
                                  isActive(all_routes.aiConfiguration) ? "active" : ""
                                }
                              >
                                AI Configuration
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.appearanceSettings}
                                className={
                                  isActive(all_routes.appearanceSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Appearance
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.pluginManager}
                                className={
                                  isActive(all_routes.pluginManager) ? "active" : ""
                                }
                              >
                                Plugin Manager
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/app-settings")}
                            className={`${
                              isParentActive("/app-settings", [
                                all_routes.invoiceSettings,
                                all_routes.invoiceTemplatesSettings,
                                all_routes.esignatures,
                                all_routes.barcodeSettings,
                                all_routes.thermalPrinter,
                                all_routes.customFields,
                                all_routes.sassSettings,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-shapes fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                            App Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.invoiceSettings}
                                className={
                                  isActive(all_routes.invoiceSettings) ? "active" : ""
                                }
                              >
                                Invoice Settings
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.invoiceTemplatesSettings}
                                className={
                                  isActive(all_routes.invoiceTemplatesSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                               Invoice Templates
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.esignatures}
                                className={
                                  isActive(all_routes.esignatures) ? "active" : ""
                                }
                              >
                                eSignatures
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.barcodeSettings}
                                className={
                                  isActive(all_routes.barcodeSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                                Barcode
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.thermalPrinter}
                                className={
                                  isActive(all_routes.thermalPrinter) ? "active" : ""
                                }
                              >
                               Thermal Printer
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.customFields}
                                className={
                                  isActive(all_routes.customFields) ? "active" : ""
                                }
                              >
                                Custom Fields
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.sassSettings}
                                className={
                                  isActive(all_routes.sassSettings) ? "active" : ""
                                }
                              >
                               SaaS Settings
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/finance-settings")}
                            className={`${
                              isParentActive("/finance-settings", [
                                all_routes.paymentMethods,
                                all_routes.bankAccountsSettings,
                                all_routes.taxRates,
                                all_routes.currencies,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-money-3 fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                            Finance Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.paymentMethods}
                                className={
                                  isActive(all_routes.paymentMethods) ? "active" : ""
                                }
                              >
                                Payment Methods
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.bankAccountsSettings}
                                className={
                                  isActive(all_routes.bankAccountsSettings)
                                    ? "active"
                                    : ""
                                }
                              >
                               Bank Accounts
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.taxRates}
                                className={
                                  isActive(all_routes.taxRates) ? "active" : ""
                                }
                              >
                                Tax Rates
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.currencies}
                                className={
                                  isActive(all_routes.currencies)
                                    ? "active"
                                    : ""
                                }
                              >
                                Currencies
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/system-settings")}
                            className={`${
                              isParentActive("/system-settings", [
                                all_routes.emailSettings,
                                all_routes.emailTemplates,
                                all_routes.smsGateways,
                                all_routes.gdprCookies,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-more-2 fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                            System Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.emailSettings}
                                className={
                                  isActive(all_routes.emailSettings) ? "active" : ""
                                }
                              >
                                Email Settings
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.emailTemplates}
                                className={
                                  isActive(all_routes.emailTemplates)
                                    ? "active"
                                    : ""
                                }
                              >
                               Email Templates
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.smsGateways}
                                className={
                                  isActive(all_routes.smsGateways) ? "active" : ""
                                }
                              >
                                SMS Gateways
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.gdprCookies}
                                className={
                                  isActive(all_routes.gdprCookies)
                                    ? "active"
                                    : ""
                                }
                              >
                                GDPR Cookies
                              </Link>
                            </li>
                          </ul>
                        </li>
                        <li className="submenu">
                          <Link
                            to="#"
                            onClick={() => handleMenuClick("/other-settings")}
                            className={`${
                              isParentActive("/other-settings", [
                                all_routes.customCss,
                                all_routes.customJs,
                                all_routes.sitemap,
                                all_routes.clearCache,
                                all_routes.storage,
                                all_routes.cronjob,
                                all_routes.systemBackup,
                                all_routes.databaseBackup,
                                all_routes.systemUpdate,
                              ])
                                ? "active subdrop"
                                : ""
                            }`}
                          >
                            <i className="isax isax-document fs-18" />
                            <span className="fs-14 fw-medium ms-2">
                            Other Settings
                            </span>
                            <span className="isax isax-arrow-down-1 arrow-menu ms-auto" />
                          </Link>
                          <ul>
                            <li>
                              <Link
                                to={all_routes.customCss}
                                className={
                                  isActive(all_routes.customCss) ? "active" : ""
                                }
                              >
                                Custom CSS
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.customJs}
                                className={
                                  isActive(all_routes.customJs)
                                    ? "active"
                                    : ""
                                }
                              >
                               Custom JS
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.sitemap}
                                className={
                                  isActive(all_routes.sitemap) ? "active" : ""
                                }
                              >
                                Sitemap
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.clearCache}
                                className={
                                  isActive(all_routes.clearCache)
                                    ? "active"
                                    : ""
                                }
                              >
                                Clear Cache
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.storage}
                                className={
                                  isActive(all_routes.storage)
                                    ? "active"
                                    : ""
                                }
                              >
                               Storage
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.cronjob}
                                className={
                                  isActive(all_routes.cronjob)
                                    ? "active"
                                    : ""
                                }
                              >
                               Cronjob
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.systemBackup}
                                className={
                                  isActive(all_routes.systemBackup)
                                    ? "active"
                                    : ""
                                }
                              >
                               System Backup
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.databaseBackup}
                                className={
                                  isActive(all_routes.databaseBackup)
                                    ? "active"
                                    : ""
                                }
                              >
                               Database Backup
                              </Link>
                            </li>
                            <li>
                              <Link
                                to={all_routes.systemUpdate}
                                className={
                                  isActive(all_routes.systemUpdate)
                                    ? "active"
                                    : ""
                                }
                              >
                               System Update
                              </Link>
                            </li>
                          </ul>
                        </li>
                   
                      </ul>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* end card body */}
        </div>
        {/* end card */}
      </div>
      {/* end col */}
    </>
  );
};

export default SettingsSidebar;
