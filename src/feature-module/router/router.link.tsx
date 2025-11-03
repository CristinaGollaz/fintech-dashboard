import { all_routes } from "./all_routes";
import { Navigate, Route } from "react-router";
import Login from "../auth/login/intex";
import AdminDashboard from "../dashboard/admin-dashboard/adminDashboard";
import AdminDashboard2 from "../dashboard/admin-dashboard-2/adminDashboard2";
import CustomerDashboard from "../dashboard/customer-dashboard/customerDashboard";
import Chat from "../application/chat/chat";
import VoiceCalls from "../application/calls/voiceCall";
import VideoCall from "../application/calls/videoCall";
import OutGoingCall from "../application/calls/outGoingCall";
import IncomingCall from "../application/calls/incomingCall";
import CallHistory from "../application/calls/callHistory";
import SuperAdminDashboard from "../dashboard/super-admin-dashboard/superAdminDashboard";
import Companies from "../companies/companies";
import Subscriptions from "../subscriptions/subscriptions";
import Packages from "../packages/packages";
import PackagesGrid from "../packages/packagesGrid";
import Domain from "../domain/domain";
import PurchaseTransaction from "../purchase-transaction/purchaseTransaction";
import ProductsList from "../products/products";
import AddProduct from "../products/addProduct";
import Calendars from "../application/calendar/calendar";
import Email from "../application/email/email";
import Todo from "../application/todo/todo";
import TodoList from "../application/todo/todoList";
import Notes from "../application/notes/notes";
import SocialFeed from "../application/social-feed/socialFeed";
import FileManager from "../application/file-manager/fileManager";
import KanbanView from "../application/kanban-view/kanbanView";
import Contacts from "../application/contacts/contacts";
import EditProduct from "../products/editProduct";
import CategoryList from "../category/category";
import UnitsList from "../units/units";
import InventoryList from "../inventory/inventory";
import InvoicesList from "../invoices/invoices";
import InvoiceDetails from "../invoices/invoiceDetails";
import Invoice from "../application/invoice/invoice";
import SearchList from "../application/search-list/searchList";
import Quotations from "../quotations/quotations";
import CreateInvoices from "../invoices/createInvoices";
import EditInvoice from "../invoices/editInvoice";
import InvoiceTemplates from "../invoices/invoiceTemplates";
import RecurringInvoices from "../invoices/recurringInvoices";
import CreditNotes from "../invoices/creditNotes";
import AddCreditNotes from "../invoices/addCreditNotes";
import EditCreditNotes from "../invoices/editCreditNotes";
import DebitNotes from "../debit-notes/debitNotes";
import AddDebitNotes from "../debit-notes/addDebitNotes";
import EditDebitNotes from "../debit-notes/editDebitNotes";
import UsersList from "../users/users";
import RolesPermissions from "../roles-permissions/rolesPermissions";
import PermissionLink from "../roles-permissions/permission";
import MembershipPlans from "../membership-plans/membershipPlans";
import MembershipAddons from "../membership-addons/membershipAddons";

import AddQutations from "../quotations/addQutations";
import EditQutations from "../quotations/editQutations";
import DeliveryChallans from "../delivery-challans/deliveryChallans";
import AddDeliveryChallans from "../delivery-challans/addDeliveryChallans";
import EditDeliveryChallans from "../delivery-challans/editDeliveryChallans";
import AddCustomer from "../customer/add-customer";
import AddInvoice from "../customer/addInvoice";
import EditCustomer from "../customer/edit-customer";
import CustomerDetails from "../customer/cutomerDetails";
import Purchases from "../Purchases-Module/purchases/purchases";
import AddPurchases from "../Purchases-Module/purchases/addPurchases";
import EditPurchases from "../Purchases-Module/purchases/editPurchases";
import AddPurchasesOrders from "../Purchases-Module/Purchase Order/addPurchasesOrders";
import EditPurchasesOrders from "../Purchases-Module/Purchase Order/editPurchasesOrders";
import PurchaseOrders from "../Purchases-Module/Purchase Order/purchaseOrders";
import Expenses from "../finance_accounts_module/expenses/expenses";
import Suppliers from "../Purchases-Module/suppliers/suppliers";
import SupplierPayment from "../Purchases-Module/supplierPayment/supplierPayment";
import { Incomes } from "../finance_accounts_module/incomes/incomes";
import Payments from "../finance_accounts_module/payments/payments";
import Transactions from "../finance_accounts_module/transactions/transactions";
import BankAccount from "../finance_accounts_module/bank-account/bankAccount";
import BankAccountType from "../finance_accounts_module/bank-account/bankAccountType";
import MoneyTransfer from "../finance_accounts_module/money-transfer/moneyTransfer";
import StockSummary from "../reports/items-report/stockSummary";
import InventoryReport from "../reports/items-report/inventoryReport";
import BestSellerReport from "../reports/items-report/bestSellerReport";
import LowStockReport from "../reports/items-report/lowStockReport";
import StockHistory from "../reports/items-report/stockHistory";
import SoldsStock from "../reports/items-report/soldsStock";
import SalesReport from "../reports/transaction-reports/salesReport";
import SalesReturns from "../reports/transaction-reports/salesReturns";
import SalesOrders from "../reports/transaction-reports/salesOrders";
import PurchasesReport from "../reports/transaction-reports/purchasesReport";
import PurchaseReturnReport from "../reports/transaction-reports/purchaseReturnReport";
import PurchaseOrdersReport from "../reports/transaction-reports/purchaseOrdersReport";
import QuotationReport from "../reports/transaction-reports/quotationReport";
import DeleteAccountRequest from "../delete-account-request/deleteAccountRequest";
import SubscribersList from "../subscribers/subscribers";
import MembershipTransactions from "../membership-transactions/membershipTransactions";
import ContactMessages from "../contact-messages/contactMessages";
import TicketsList from "../tickets/ticketsList";
import Tickets from "../tickets/tickets";
import TicketKanban from "../ticket-kanban/ticketKanban";
import TicketDetails from "../ticket-details/ticketDetails";
import CustomersReport from "../reports/user-reports/customersReport";
import CustomerDueReport from "../reports/user-reports/customerDueReport";
import SupplierReport from "../reports/user-reports/supplierReport";
import AccountSettings from "../settings/general-settings/accountSettings";
import SecuritySettings from "../settings/general-settings/securitySettings";
import PlansBillings from "../settings/general-settings/plansBillings";
import NotificationsSettings from "../settings/general-settings/notificationsSettings";
import IntegrationsSettings from "../settings/general-settings/integrationsSettings";
import CompanySettings from "../settings/website-settings/companySettings";
import LocalizationSettings from "../settings/website-settings/localizationSettings";
import PrefixesSettings from "../settings/website-settings/prefixesSettings";
import PreferenceSettings from "../settings/website-settings/preferenceSettings";
import SeoSetup from "../settings/website-settings/seoSetup";
import LanguageSettings from "../settings/website-settings/languageSettings";
import LanguageSetting2 from "../settings/website-settings/languageSetting2";
import MaintenanceMode from "../settings/website-settings/maintenanceMode";
import AuthenticationSettings from "../settings/website-settings/authenticationSettings";
import PaymentSummary from "../reports/finance-reports/paymentSummary";
import AiConfiguration from "../settings/website-settings/aiConfiguration";
import AppearanceSettings from "../settings/website-settings/appearanceSettings";
import PluginManager from "../settings/website-settings/pluginManager";
import Pages from "../content/pages";
import Blogs from "../content/blogs";
import AddBlogs from "../content/addBlogs";
import BlogDetails from "../content/blogDetails";
import TaxReport from "../reports/finance-reports/taxReport";
import ExpenseReport from "../reports/accounting-report/expenseReport";
import IncomeReport from "../reports/accounting-report/incomeReport";
import ProfitLossReport from "../reports/accounting-report/profitLossReport";
import AnnualReport from "../reports/accounting-report/annualReport";
import BalanceSheet from "../reports/accounting-report/balanceSheet";
import TrialBalance from "../reports/accounting-report/trialBalance";
import CashFlow from "../reports/accounting-report/cashFlow";
import AccountStatement from "../reports/accounting-report/accountStatement";
import GeneralInvoice1 from "../invoice-pages/generalInvoice1";
import GeneralInvoice2 from "../invoice-pages/generalInvoice2";
import GeneralInvoice3 from "../invoice-pages/generalInvoice3";
import GeneralInvoice4 from "../invoice-pages/generalInvoice4";
import GeneralInvoice5 from "../invoice-pages/generalInvoice5";
import GeneralInvoice6 from "../invoice-pages/generalInvoice6";
import GeneralInvoice7 from "../invoice-pages/generalInvoice7";
import GeneralInvoice8 from "../invoice-pages/generalInvoice8";
import GeneralInvoice9 from "../invoice-pages/generalInvoice9";
import GeneralInvoice10 from "../invoice-pages/generalInvoice10";
import BusBookingInvoice from "../invoice-pages/busBookingInvoice";
import CoffeeShopInvoice from "../invoice-pages/coffeeShopInvoice";
import DomainHostingInvoice from "../invoice-pages/domainHostingInvoice";
import EcommerceInvoice from "../invoice-pages/ecommerceInvoice";
import FitnessCenterInvoice from "../invoice-pages/fitnessCenterInvoice";
import FlightBookingInvoice from "../invoice-pages/flightBookingInvoice";
import HotelBookingInvoice from "../invoice-pages/hotelBookingInvoice";
import InternetBillingInvoice from "../invoice-pages/internetBillingInvoice";
import InvoiceMedical from "../invoice-pages/invoiceMedical";
import MoneyExchangeInvoice from "../invoice-pages/moneyExchangeInvoice";
import MovieTicketBookingInvoice from "../invoice-pages/movieTicketBookingInvoice";
import RestaurantsInvoice from "../invoice-pages/restaurantsInvoice";
import StudentBillingInvoice from "../invoice-pages/studentBillingInvoice";
import TrainTicketInvoice from "../invoice-pages/trainTicketInvoice";
import ReceiptInvoice1 from "../invoice-pages/receiptInvoice1";
import ReceiptInvoice2 from "../invoice-pages/receiptInvoice2";
import ReceiptInvoice3 from "../invoice-pages/receiptInvoice3";
import ReceiptInvoice4 from "../invoice-pages/receiptInvoice4";
import InvoiceSettings from "../settings/app-settings/invoiceSettings";
import InvoiceTemplatesSettings from "../settings/app-settings/invoiceTemplatesSettings";
import Esignatures from "../settings/app-settings/esignatures";
import BarcodeSettings from "../settings/app-settings/barcodeSettings";
import ThermalPrinter from "../settings/app-settings/thermalPrinter";
import CustomFields from "../settings/app-settings/customFields";
import SassSettings from "../settings/app-settings/sassSettings";
import PaymentMethods from "../settings/finance-settings/paymentMethods";
import BankAccountsSettings from "../settings/finance-settings/bankAccountsSettings";
import TaxRates from "../settings/finance-settings/taxRates";
import Currencies from "../settings/finance-settings/currencies";
import EmailSettings from "../settings/system-settings/emailSettings";
import EmailTemplates from "../settings/system-settings/emailTemplates";
import SmsGateways from "../settings/system-settings/smsGateways";
import GdprCookies from "../settings/system-settings/gdprCookies";
import CustomCss from "../settings/other-settings/customCss";
import CustomJs from "../settings/other-settings/customJs";
import Sitemap from "../settings/other-settings/sitemap";
import ClearCache from "../settings/other-settings/clearCache";
import Storage from "../settings/other-settings/storage";
import Cronjob from "../settings/other-settings/cronjob";
import SystemBackup from "../settings/other-settings/systemBackup";
import DatabaseBackup from "../settings/other-settings/databaseBackup";
import SystemUpdate from "../settings/other-settings/systemUpdate";
import BlogCategories from "../content/blogCategories";
import BlogTags from "../content/blogTags";
import BlogComments from "../content/blogComments";
import Countries from "../content/locations/countries";
import State from "../content/locations/state";
import Cities from "../content/locations/cities";
import Testimonials from "../content/testimonials";
import Faq from "../content/faq";
import Dragula from "../ui-interface/ui-advance/dragula/dragula";
import CustomerInvoices from "../dashboard/customer-dashboard/customerInvoices";
import CustomerInvoiceDetails from "../dashboard/customer-dashboard/customerInvoiceDetails";
import CustomerRecurringInvoices from "../dashboard/customer-dashboard/customerRecurringInvoices";
import CustomerTransactions from "../dashboard/customer-dashboard/customerTransactions";
import CustomerPaymentSummary from "../dashboard/customer-dashboard/customerPaymentSummary";
import CustomerInvoiceReport from "../dashboard/customer-dashboard/customerInvoiceReport";
import CustomerAccountSettings from "../dashboard/customer-dashboard/customerAccountSettings";
import CustomerSecuritySettings from "../dashboard/customer-dashboard/customerSecuritySettings";
import CustomerPlansSettings from "../dashboard/customer-dashboard/customerPlansSettings";
import CustomerNotificationSettings from "../dashboard/customer-dashboard/customerNotificationSettings";
import Profile from "../pages/profile";
import Starter from "../pages/starter";
import Gallery from "../pages/gallery";
import Pricing from "../pages/pricing";
import Timeline from "../pages/timeline";
import ComingSoon from "../pages/comingSoon";
import UnderMaintenance from "../pages/underMaintenance";
import Error404 from "../pages/error404";
import Error500 from "../pages/error500";
import ApiKeys from "../pages/apiKeys";
import PrivacyPolicy from "../pages/privacyPolicy";
import TermsCondition from "../pages/termsCondition";
import Register from "../auth/register";
import ForgotPassword from "../auth/forgotPassword";
import ResetPassword from "../auth/resetPassword";
import EmailVerification from "../auth/emailVerification";
import TwoStepVerification from "../auth/twoStepVerification";
import LockScreen from "../auth/lockScreen";
import Success from "../auth/success";
import UiAccordion from "../ui-interface/base-ui/uiAccordion";
import UiAlerts from "../ui-interface/base-ui/uiAlerts";
import UiAvatar from "../ui-interface/base-ui/uiAvatar";
import UiBadges from "../ui-interface/base-ui/uiBadges";
import UiBreadcrumb from "../ui-interface/base-ui/uiBreadcrumb";
import UiButtons from "../ui-interface/base-ui/uiButtons";
import UiButtonsGroup from "../ui-interface/base-ui/uiButtonsGroup";
import UiCards from "../ui-interface/base-ui/uiCards";
import UiCarousel from "../ui-interface/base-ui/uiCarousel";
import UiCollapse from "../ui-interface/base-ui/uiCollapse";
import UiDropdowns from "../ui-interface/base-ui/uiDropdowns";
import UiRatio from "../ui-interface/base-ui/uiRatio";
import UiGrid from "../ui-interface/base-ui/uiGrid";
import UiImages from "../ui-interface/base-ui/uiImages";
import UiLinks from "../ui-interface/base-ui/uiLinks";
import UiListGroup from "../ui-interface/base-ui/uiListGroup";
import UiModals from "../ui-interface/base-ui/uiModals";
import UiOffcanvas from "../ui-interface/base-ui/uiOffcanvas";
import UiPagination from "../ui-interface/base-ui/uiPagination";
import UiPlaceholders from "../ui-interface/base-ui/uiPlaceholders";
import UiPopovers from "../ui-interface/base-ui/uiPopovers";
import UiProgress from "../ui-interface/base-ui/uiProgress";
import UiScrollspy from "../ui-interface/base-ui/uiScrollspy";
import UiSpinner from "../ui-interface/base-ui/uiSpinner";
import UiNavTabs from "../ui-interface/base-ui/uiNavTabs";
import UiToasts from "../ui-interface/base-ui/uiToasts";
import UiTooltips from "../ui-interface/base-ui/uiTooltips";
import UiTypography from "../ui-interface/base-ui/uiTypography";
import UiUtilities from "../ui-interface/base-ui/uiUtilities";
import UiClipboard from "../ui-interface/ui-advance/uiClipboard";
import UiRangeslider from "../ui-interface/ui-advance/uiRangeslider";
import UiLightbox from "../ui-interface/ui-advance/uiLightbox";
import UiRating from "../ui-interface/ui-advance/uiRating";
import UiCounter from "../ui-interface/ui-advance/uiCounter";
import UiScrollbar from "../ui-interface/ui-advance/uiScrollbar";
import ChartApex from "../ui-interface/charts/apexcharts";
import ChartJSExample from "../ui-interface/charts/chartjs";
import MapsLeaflet from "../ui-interface/map/leaflet";
import TablesBasic from "../ui-interface/table/tables-basic";
import DataTables from "../ui-interface/table/data-tables";
import IconFontawesome from "../ui-interface/icons/iconFontawesome";
import IconTabler from "../ui-interface/icons/iconTabler";
import IconBootstrap from "../ui-interface/icons/iconBootstrap";
import IconRemix from "../ui-interface/icons/iconRemix";
import IconIonic from "../ui-interface/icons/iconIonic";
import IconMaterial from "../ui-interface/icons/iconMaterial";
import IconPe7 from "../ui-interface/icons/iconPe7";
import IconThemify from "../ui-interface/icons/iconThemify";
import IconWeather from "../ui-interface/icons/iconWeather";
import IconTypicon from "../ui-interface/icons/iconTypicon";
import IconFlag from "../ui-interface/icons/iconFlag";
import FormBasicInputs from "../ui-interface/forms/form-elements/formBasicInputs";
import FormCheckboxRadios from "../ui-interface/forms/form-elements/formCheckboxRadios";
import FormInputGroups from "../ui-interface/forms/form-elements/formInputGroups";
import FormGridGutters from "../ui-interface/forms/form-elements/formGridGutters";
import FormFileupload from "../ui-interface/forms/form-elements/formFileupload";
import FormHorizontal from "../ui-interface/forms/form-layouts/formHorizontal";
import FormVertical from "../ui-interface/forms/form-layouts/formVertical";
import FormFloatingLabels from "../ui-interface/forms/form-layouts/formFloatingLabels";
import FormValidation from "../ui-interface/forms/form-validation/formValidation";
import FormSelect2 from "../ui-interface/forms/form-select2/formSelect2";
import FormWizard from "../ui-interface/forms/form-wizard/formWizard";
import FormMask from "../ui-interface/forms/input-masks/inputMasks";
import FormPickers from "../ui-interface/forms/form-pickers/formPickers";
import Customers from "../inventory/customers";
import Notification from "../notification/notification";
import Branch from "../new-module/branch/branch";
import StockTransfer from "../new-module/stock-transfer/stockTransfer";
import Shiftandschedule from "../new-module/shift-and-schedule/shiftandschedule";
import Subscriber from "../new-module/subscriber/subscriber";
import RewardPointsDetails from "../new-module/reward-points/reward-points-details/rewardPointsDetails";
import RewardPoints from "../new-module/reward-points/rewardPoints";
import Shipment from "../new-module/shipment/shipment";
import ShipmentDetails from "../new-module/shipment/shipment-details/shipmentDetails";
import RequisitionManagement from "../new-module/requisition-management/requisitionManagement";



const routes = all_routes;

export const publicRoutes = [
  {
    path: "/react/template/",
    name: "Root",
    element: <Navigate to={routes.adminDashboard} />,
    route: Route,
  },
  {
    path: "*", // ✅ Catch-all route for 404s
    element: <Navigate to={routes.adminDashboard} />,
    route: Route,
  },
  {
    path: routes.layoutDefault,
    element: <AdminDashboard />,
    route: Route,
  },
 
  {
    path: routes.layoutSingle,
    element: <AdminDashboard />,
    route: Route,
  },
  {
    path: routes.layoutMini,
    element: <AdminDashboard />,
    route: Route,
  },


  {
    path: routes.layoutTransparent,
    element: <AdminDashboard />,
    route: Route,
  },
  {
    path: routes.layoutWithoutHeader,
    element: <AdminDashboard />,
    route: Route,
  },
  {
    path: routes.layoutRtl,
    element: <AdminDashboard />,
    route: Route,
  },
  {
    path: routes.layoutDark,
    element: <AdminDashboard />,
    route: Route,
  },

  {
    path: routes.adminDashboard,
    element: <AdminDashboard />,
    route: Route,
  },
  {
    path: routes.adminDashboard2,
    element: <AdminDashboard2 />,
    route: Route,
  },
  {
    path: routes.customerDashboard,
    element: <CustomerDashboard />,
    route: Route,
  },
  {
    path: routes.chat,
    element: <Chat />,
    route: Route,
  },
  {
    path: routes.voiceCall,
    element: <VoiceCalls />,
    route: Route,
  },
  {
    path: routes.videoCall,
    element: <VideoCall />,
    route: Route,
  },
  {
    path: routes.incomingCall,
    element: <IncomingCall />,
    route: Route,
  },
  {
    path: routes.outgoingCall,
    element: <OutGoingCall />,
    route: Route,
  },
  {
    path: routes.callHistory,
    element: <CallHistory />,
    route: Route,
  },
  {
    path: routes.superAdminDashboard,
    element: <SuperAdminDashboard />,
    route: Route,
  },
  {
    path: routes.companies,
    element: <Companies />,
    route: Route,
  },
  {
    path: routes.subscriptions,
    element: <Subscriptions />,
    route: Route,
  },
  {
    path: routes.packages,
    element: <Packages />,
    route: Route,
  },
  {
    path: routes.packagesGrid,
    element: <PackagesGrid />,
    route: Route,
  },
  {
    path: routes.domain,
    element: <Domain />,
    route: Route,
  },
  {
    path: routes.purchaseTransaction,
    element: <PurchaseTransaction />,
    route: Route,
  },
  {
    path: routes.products,
    element: <ProductsList />,
    route: Route,
  },
  {
    path: routes.addProduct,
    element: <AddProduct />,
    route: Route,
  },
  {
    path: routes.editProduct,
    element: <EditProduct />,
    route: Route,
  },
  {
    path: routes.category,
    element: <CategoryList />,
    route: Route,
  },
  {
    path: routes.units,
    element: <UnitsList />,
    route: Route,
  },
  {
    path: routes.inventory,
    element: <InventoryList />,
    route: Route,
  },
  {
    path: routes.invoices,
    element: <InvoicesList />,
    route: Route,
  },
  {
    path: routes.createInvoices,
    element: <CreateInvoices />,
    route: Route,
  },
  {
    path: routes.editInvoice,
    element: <EditInvoice />,
    route: Route,
  },
  {
    path: routes.invoiceDetails,
    element: <InvoiceDetails />,
    route: Route,
  },
  {
    path: routes.invoiceTemplates,
    element: <InvoiceTemplates />,
    route: Route,
  },
  {
    path: routes.recurringInvoices,
    element: <RecurringInvoices />,
    route: Route,
  },
  {
    path: routes.creditNotes,
    element: <CreditNotes />,
    route: Route,
  },
  {
    path: routes.addCreditNotes,
    element: <AddCreditNotes />,
    route: Route,
  },
  {
    path: routes.editCreditNotes,
    element: <EditCreditNotes />,
    route: Route,
  },
  {
    path: routes.debitNotes,
    element: <DebitNotes />,
    route: Route,
  },
  {
    path: routes.addDebitNotes,
    element: <AddDebitNotes />,
    route: Route,
  },
  {
    path: routes.editDebitNotes,
    element: <EditDebitNotes />,
    route: Route,
  },
  {
    path: routes.users,
    element: <UsersList />,
    route: Route,
  },
  {
    path: routes.rolesPermissions,
    element: <RolesPermissions />,
    route: Route,
  },
  {
    path: routes.permission,
    element: <PermissionLink />,
    route: Route,
  },
  {
    path: routes.membershipPlans,
    element: <MembershipPlans />,
    route: Route,
  },
  {
    path: routes.membershipAddons,
    element: <MembershipAddons />,
    route: Route,
  },
  {
    path: routes.deleteAccountRequest,
    element: <DeleteAccountRequest />,
    route: Route,
  },
  {
    path: routes.subscribers,
    element: <SubscribersList />,
    route: Route,
  },
  {
    path: routes.membershipTransactions,
    element: <MembershipTransactions />,
    route: Route,
  },
  {
    path: routes.contactMessages,
    element: <ContactMessages />,
    route: Route,
  },
  {
    path: routes.tickets,
    element: <Tickets />,
    route: Route,
  },
  {
    path: routes.notification,
    element: <Notification />,
    route: Route,
  },
  {
    path: routes.ticketsList,
    element: <TicketsList />,
    route: Route,
  },
  {
    path: routes.ticketKanban,
    element: <TicketKanban />,
    route: Route,
  },
  {
    path: routes.ticketDetails,
    element: <TicketDetails />,
    route: Route,
  },
  {
    path: routes.calendar,
    element: <Calendars />,
    route: Route,
  },
  {
    path: routes.email,
    element: <Email />,
    route: Route,
  },
  {
    path: routes.todo,
    element: <Todo />,
    route: Route,
  },
  {
    path: routes.todoList,
    element: <TodoList />,
    route: Route,
  },
  {
    path: routes.notes,
    element: <Notes />,
    route: Route,
  },
  {
    path: routes.socialFeed,
    element: <SocialFeed />,
    route: Route,
  },
  {
    path: routes.fileManager,
    element: <FileManager />,
    route: Route,
  },
  {
    path: routes.kanbanView,
    element: <KanbanView />,
    route: Route,
  },
  {
    path: routes.contacts,
    element: <Contacts />,
    route: Route,
  },
  {
    path: routes.invoice,
    element: <Invoice />,
    route: Route,
  },
  {
    path: routes.searchList,
    element: <SearchList />,
    route: Route,
  },
  {
    path: routes.quotations,
    element: <Quotations />,
    route: Route,
  },
  {
    path: routes.addquotations,
    element: <AddQutations />,
    route: Route,
  },
  {
    path: routes.editquotations,
    element: <EditQutations />,
    route: Route,
  },
  {
    path: routes.deliveryChallans,
    element: <DeliveryChallans />,
    route: Route,
  },
  {
    path: routes.addDeliveryChallans,
    element: <AddDeliveryChallans />,
    route: Route,
  },
  {
    path: routes.editDeliveryChallans,
    element: <EditDeliveryChallans />,
    route: Route,
  },
  {
    path: routes.customers,
    element: <Customers/>,
    route: Route,
  },
  {
    path: routes.addCustomer,
    element: <AddCustomer />,
    route: Route,
  },
  {
    path: routes.editCustomer,
    element: <EditCustomer />,
    route: Route,
  },
  {
    path: routes.addInvoice,
    element: <AddInvoice />,
    route: Route,
  },
  {
    path: routes.customerDetails,
    element: <CustomerDetails />,
    route: Route,
  },
  {
    path: routes.purchases,
    element: <Purchases />,
    route: Route,
  },
  {
    path: routes.addPurchase,
    element: <AddPurchases />,
    route: Route,
  },
  {
    path: routes.editPurchase,
    element: <EditPurchases />,
    route: Route,
  },
  {
    path: routes.purchaseOrders,
    element: <PurchaseOrders />,
    route: Route,
  },
  {
    path: routes.addPurchaseOrders,
    element: <AddPurchasesOrders />,
    route: Route,
  },
  {
    path: routes.editPurchaseOrders,
    element: <EditPurchasesOrders />,
    route: Route,
  },
  {
    path: routes.expenses,
    element: <Expenses />,
    route: Route,
  },
  {
    path: routes.suppliers,
    element: <Suppliers />,
    route: Route,
  },
  {
    path: routes.suppliersPayments,
    element: <SupplierPayment />,
    route: Route,
  },
  {
    path: routes.incomes,
    element: <Incomes />,
    route: Route,
  },
  {
    path: routes.payments,
    element: <Payments />,
    route: Route,
  },
  {
    path: routes.transactions,
    element: <Transactions />,
    route: Route,
  },
  {
    path: routes.bankAccounts,
    element: <BankAccount />,
    route: Route,
  },
  {
    path: routes.bankAccountsType,
    element: <BankAccountType />,
    route: Route,
  },
  {
    path: routes.moneyTransfer,
    element: <MoneyTransfer />,
    route: Route,
  },
  {
    path: routes.stockSummary,
    element: <StockSummary />,
    route: Route,
  },
  {
    path: routes.inventoryReport,
    element: <InventoryReport />,
    route: Route,
  },
  {
    path: routes.bestSeller,
    element: <BestSellerReport />,
    route: Route,
  },
  {
    path: routes.lowStock,
    element: <LowStockReport />,
    route: Route,
  },
  {
    path: routes.stockHistory,
    element: <StockHistory />,
    route: Route,
  },
  {
    path: routes.soldStock,
    element: <SoldsStock />,
    route: Route,
  },
  {
    path: routes.salesReport,
    element: <SalesReport />,
    route: Route,
  },
  {
    path: routes.salesReturns,
    element: <SalesReturns />,
    route: Route,
  },
  {
    path: routes.salesOrders,
    element: <SalesOrders />,
    route: Route,
  },
  {
    path: routes.purchaseReport,
    element: <PurchasesReport />,
    route: Route,
  },
  {
    path: routes.purchaseReturnReport,
    element: <PurchaseReturnReport />,
    route: Route,
  },
  {
    path: routes.purchaseOrdersReport,
    element: <PurchaseOrdersReport />,
    route: Route,
  },
  {
    path: routes.quotationReport,
    element: <QuotationReport />,
    route: Route,
  },
  {
    path: routes.customersReport,
    element: <CustomersReport />,
    route: Route,
  },
  {
    path: routes.customerDueReport,
    element: <CustomerDueReport />,
    route: Route,
  },
  {
    path: routes.supplierReport,
    element: <SupplierReport />,
    route: Route,
  },
  {
    path: routes.accountSettings,
    element: <AccountSettings />,
    route: Route,
  },
  {
    path: routes.securitySettings,
    element: <SecuritySettings />,
    route: Route,
  },
  {
    path: routes.plansBillings,
    element: <PlansBillings />,
    route: Route,
  },
  {
    path: routes.notificationsSettings,
    element: <NotificationsSettings />,
    route: Route,
  },
  {
    path: routes.integrationsSettings,
    element: <IntegrationsSettings />,
    route: Route,
  },
  {
    path: routes.companySettings,
    element: <CompanySettings />,
    route: Route,
  },
  {
    path: routes.localizationSettings,
    element: <LocalizationSettings />,
    route: Route,
  },
  {
    path: routes.prefixesSettings,
    element: <PrefixesSettings />,
    route: Route,
  },
  {
    path: routes.preferenceSettings,
    element: <PreferenceSettings />,
    route: Route,
  },
  {
    path: routes.seoSetup,
    element: <SeoSetup />,
    route: Route,
  },
  {
    path: routes.languageSettings,
    element: <LanguageSettings />,
    route: Route,
  },
  {
    path: routes.languageSettings2,
    element: <LanguageSetting2 />,
    route: Route,
  },
  {
    path: routes.maintenanceMode,
    element: <MaintenanceMode />,
    route: Route,
  },
  {
    path: routes.authenticationSettings,
    element: <AuthenticationSettings />,
    route: Route,
  },
  {
    path: routes.paymentSummary,
    element: <PaymentSummary />,
    route: Route,
  },
  {
    path: routes.aiConfiguration,
    element: <AiConfiguration />,
    route: Route,
  },
  {
    path: routes.appearanceSettings,
    element: <AppearanceSettings />,
    route: Route,
  },
  {
    path: routes.pluginManager,
    element: <PluginManager />,
    route: Route,
  },
  {
    path: routes.pages,
    element: <Pages />,
    route: Route,
  },
  {
    path: routes.blogs,
    element: <Blogs />,
    route: Route,
  },
  {
    path: routes.addBlogs,
    element: <AddBlogs />,
    route: Route,
  },
  {
    path: routes.blogDetails,
    element: <BlogDetails />,
    route: Route,
  },
  {
    path: routes.taxReport,
    element: <TaxReport />,
    route: Route,
  },
  {
    path: routes.expenseReport,
    element: <ExpenseReport />,
    route: Route,
  },
  {
    path: routes.incomeReport,
    element: <IncomeReport />,
    route: Route,
  },
  {
    path: routes.profitLossReport,
    element: <ProfitLossReport />,
    route: Route,
  },
  {
    path: routes.annualReport,
    element: <AnnualReport />,
    route: Route,
  },
  {
    path: routes.balanceSheet,
    element: <BalanceSheet />,
    route: Route,
  },
  {
    path: routes.trialBalance,
    element: <TrialBalance />,
    route: Route,
  },
  {
    path: routes.cashFlow,
    element: <CashFlow />,
    route: Route,
  },
  {
    path: routes.accountStatement,
    element: <AccountStatement />,
    route: Route,
  },
  {
    path: routes.invoiceSettings,
    element: <InvoiceSettings />,
    route: Route,
  },
  {
    path: routes.invoiceTemplatesSettings,
    element: <InvoiceTemplatesSettings />,
    route: Route,
  },
  {
    path: routes.esignatures,
    element: <Esignatures />,
    route: Route,
  },
  {
    path: routes.esignatures,
    element: <Esignatures />,
    route: Route,
  },
  {
    path: routes.barcodeSettings,
    element: <BarcodeSettings />,
    route: Route,
  },
  {
    path: routes.thermalPrinter,
    element: <ThermalPrinter />,
    route: Route,
  },
  {
    path: routes.customFields,
    element: <CustomFields />,
    route: Route,
  },
  {
    path: routes.sassSettings,
    element: <SassSettings />,
    route: Route,
  },
  {
    path: routes.paymentMethods,
    element: <PaymentMethods />,
    route: Route,
  },
  {
    path: routes.bankAccountsSettings,
    element: <BankAccountsSettings />,
    route: Route,
  },
  {
    path: routes.taxRates,
    element: <TaxRates />,
    route: Route,
  },
  {
    path: routes.currencies,
    element: <Currencies />,
    route: Route,
  },
  {
    path: routes.emailSettings,
    element: <EmailSettings />,
    route: Route,
  },
  {
    path: routes.emailTemplates,
    element: <EmailTemplates />,
    route: Route,
  },
  {
    path: routes.smsGateways,
    element: <SmsGateways />,
    route: Route,
  },
  {
    path: routes.gdprCookies,
    element: <GdprCookies />,
    route: Route,
  },
  {
    path: routes.customCss,
    element: <CustomCss />,
    route: Route,
  },
  {
    path: routes.customJs,
    element: <CustomJs />,
    route: Route,
  },
  {
    path: routes.sitemap,
    element: <Sitemap />,
    route: Route,
  },
  {
    path: routes.clearCache,
    element: <ClearCache />,
    route: Route,
  },
  {
    path: routes.storage,
    element: <Storage />,
    route: Route,
  },
  {
    path: routes.cronjob,
    element: <Cronjob />,
    route: Route,
  },
  {
    path: routes.systemBackup,
    element: <SystemBackup />,
    route: Route,
  },
  {
    path: routes.databaseBackup,
    element: <DatabaseBackup />,
    route: Route,
  },
  {
    path: routes.systemUpdate,
    element: <SystemUpdate />,
    route: Route,
  },
  {
    path: routes.profile,
    element: <Profile />,
    route: Route,
  },
  {
    path: routes.starter,
    element: <Starter />,
    route: Route,
  },
  {
    path: routes.gallery,
    element: <Gallery />,
    route: Route,
  },
  {
    path: routes.pricing,
    element: <Pricing />,
    route: Route,
  },
  {
    path: routes.timeline,
    element: <Timeline />,
    route: Route,
  },  
  {
    path: routes.apiKeys,
    element: <ApiKeys />,
    route: Route,
  },  
  {
    path: routes.privacyPolicy,
    element: <PrivacyPolicy />,
    route: Route,
  },  
  {
    path: routes.termsCondition,
    element: <TermsCondition />,
    route: Route,
  },  
  {
    path: routes.blogCategories,
    element: <BlogCategories />,
    route: Route,
  },
  {
    path: routes.blogTags,
    element: <BlogTags />,
    route: Route,
  },
  {
    path: routes.blogComments,
    element: <BlogComments />,
    route: Route,
  },
  {
    path: routes.countries,
    element: <Countries />,
    route: Route,
  },
  {
    path: routes.states,
    element: <State />,
    route: Route,
  },
  {
    path: routes.cities,
    element: <Cities />,
    route: Route,
  },
  {
    path: routes.testimonials,
    element: <Testimonials />,
    route: Route,
  },
  {
    path: routes.faq,
    element: <Faq />,
    route: Route,
  },
  {
    path: routes.dragula,
    element: <Dragula />,
    route: Route,
  },
  {
    path: routes.customerQuotation,
    element: <Quotations />,
    route: Route,
  },
  {
    path: routes.uiAccordion,
    element: <UiAccordion />,
    route: Route,
  },
  {
    path: routes.uiAlerts,
    element: <UiAlerts />,
    route: Route,
  },
  {
    path: routes.uiAvatar,
    element: <UiAvatar />,
    route: Route,
  },
  {
    path: routes.uiBadges,
    element: <UiBadges />,
    route: Route,
  },
  {
    path: routes.uiBreadcrumb,
    element: <UiBreadcrumb />,
    route: Route,
  },
  {
    path: routes.uiButtons,
    element: <UiButtons />,
    route: Route,
  },
  {
    path: routes.uiButtonsGroup,
    element: <UiButtonsGroup />,
    route: Route,
  },
  {
    path: routes.uiCards,
    element: <UiCards />,
    route: Route,
  },
  {
    path: routes.uiCarousel,
    element: <UiCarousel />,
    route: Route,
  },
  {
    path: routes.uiCollapse,
    element: <UiCollapse />,
    route: Route,
  },
  {
    path: routes.uiDropdowns,
    element: <UiDropdowns />,
    route: Route,
  },
  {
    path: routes.uiRatio,
    element: <UiRatio />,
    route: Route,
  },
  {
    path: routes.uiGrid,
    element: <UiGrid />,
    route: Route,
  },
  {
    path: routes.uiImages,
    element: <UiImages />,
    route: Route,
  },
  {
    path: routes.uiLinks,
    element: <UiLinks />,
    route: Route,
  },
  {
    path: routes.uiListGroup,
    element: <UiListGroup />,
    route: Route,
  },
  {
    path: routes.uiModals,
    element: <UiModals />,
    route: Route,
  },
  {
    path: routes.uiOffcanvas,
    element: <UiOffcanvas />,
    route: Route,
  },
  {
    path: routes.uiPagination,
    element: <UiPagination />,
    route: Route,
  },
  {
    path: routes.uiPlaceholders,
    element: <UiPlaceholders />,
    route: Route,
  },
  {
    path: routes.uiPopovers,
    element: <UiPopovers />,
    route: Route,
  },
  {
    path: routes.uiProgress,
    element: <UiProgress />,
    route: Route,
  },
  {
    path: routes.uiScrollspy,
    element: <UiScrollspy />,
    route: Route,
  },
  {
    path: routes.uiSpinner,
    element: <UiSpinner />,
    route: Route,
  },
  {
    path: routes.uiNavTabs,
    element: <UiNavTabs />,
    route: Route,
  },
  {
    path: routes.uiToasts,
    element: <UiToasts />,
    route: Route,
  },
  {
    path: routes.uiTooltips,
    element: <UiTooltips />,
    route: Route,
  },
  {
    path: routes.uiTypography,
    element: <UiTypography />,
    route: Route,
  },
  {
    path: routes.uiUtilities,
    element: <UiUtilities />,
    route: Route,
  },
  {
    path: routes.uiClipboard,
    element: <UiClipboard />,
    route: Route,
  },
  {
    path: routes.uiRangeslider,
    element: <UiRangeslider />,
    route: Route,
  },
  {
    path: routes.uiLightbox,
    element: <UiLightbox />,
    route: Route,
  },
  {
    path: routes.uiRating,
    element: <UiRating />,
    route: Route,
  },
  {
    path: routes.uiCounter,
    element: <UiCounter />,
    route: Route,
  },
  {
    path: routes.uiScrollbar,
    element: <UiScrollbar />,
    route: Route,
  },
  {
    path: routes.chartApex,
    element: <ChartApex />,
    route: Route,
  },
  {
    path: routes.chartJs,
    element: <ChartJSExample />,
    route: Route,
  },
  {
    path: routes.mapsLeaflet,
    element: <MapsLeaflet />,
    route: Route,
  },
  {
    path: routes.tablesBasic,
    element: <TablesBasic />,
    route: Route,
  },
  {
    path: routes.dataTables,
    element: <DataTables />,
    route: Route,
  },
  {
    path: routes.iconFontawesome,
    element: <IconFontawesome />,
    route: Route,
  },
  {
    path: routes.iconTabler,
    element: <IconTabler />,
    route: Route,
  },
  {
    path: routes.iconBootstrap,
    element: <IconBootstrap />,
    route: Route,
  },
  {
    path: routes.iconRemix,
    element: <IconRemix />,
    route: Route,
  },
  {
    path: routes.iconIonic,
    element: <IconIonic />,
    route: Route,
  },
  {
    path: routes.iconMaterial,
    element: <IconMaterial />,
    route: Route,
  },
  {
    path: routes.iconPe7,
    element: <IconPe7 />,
    route: Route,
  },
  {
    path: routes.iconThemify,
    element: <IconThemify />,
    route: Route,
  },
  {
    path: routes.iconWeather,
    element: <IconWeather />,
    route: Route,
  },
  {
    path: routes.iconTypicon,
    element: <IconTypicon />,
    route: Route,
  },
  {
    path: routes.iconFlag,
    element: <IconFlag />,
    route: Route,
  },
  {
    path: routes.formBasicInputs,
    element: <FormBasicInputs />,
    route: Route,
  },
  {
    path: routes.formCheckboxRadios,
    element: <FormCheckboxRadios />,
    route: Route,
  },
  {
    path: routes.formInputGroups,
    element: <FormInputGroups />,
    route: Route,
  },
  {
    path: routes.formGridGutters,
    element: <FormGridGutters />,
    route: Route,
  },
  {
    path: routes.formFileupload,
    element: <FormFileupload />,
    route: Route,
  },
  {
    path: routes.formHorizontal,
    element: <FormHorizontal />,
    route: Route,
  },
  {
    path: routes.formVertical,
    element: <FormVertical />,
    route: Route,
  },
  {
    path: routes.formFloatingLabels,
    element: <FormFloatingLabels />,
    route: Route,
  },
  {
    path: routes.formValidation,
    element: <FormValidation />,
    route: Route,
  },
  {
    path: routes.formSelect2,
    element: <FormSelect2 />,
    route: Route,
  },
  {
    path: routes.formPickers,
    element: <FormPickers />,
    route: Route,
  },
  {  
    path: routes.customerInvoices,
    element: <CustomerInvoices />,
    route: Route,
  },
  {
    path: routes.customerInvoiceDetails,
    element: <CustomerInvoiceDetails />,
    route: Route,
  },
  {
    path: routes.customerRecurringInvoices,
    element: <CustomerRecurringInvoices />,
    route: Route,
  },
  {
    path: routes.customerTransactions,
    element: <CustomerTransactions />,
    route: Route,
  },
  {
    path: routes.customerPaymentSummary,
    element: <CustomerPaymentSummary />,
    route: Route,
  },
  {
    path: routes.customerInvoiceReport,
    element: <CustomerInvoiceReport />,
    route: Route,
  },
  {
    path: routes.customerAccountSettings,
    element: <CustomerAccountSettings />,
    route: Route,
  },
  {
    path: routes.customerSecuritySettings,
    element: <CustomerSecuritySettings />,
    route: Route,
  },
  {
    path: routes.customerPlansSettings,
    element: <CustomerPlansSettings />,
    route: Route,
  },
  {
    path: routes.customerNotificationSettings,
    element: <CustomerNotificationSettings />,
    route: Route,
  },
  {
    path: routes.formWizard,
    element: <FormWizard />,
    route: Route,
  },
  {
    path: routes.formMask,
    element: <FormMask />,
    route: Route,
  },
  {
    path: routes.branch,
    element: <Branch />,
    route: Route,
  },
  {
    path: routes.stockTransfer,
    element: <StockTransfer />,
    route: Route,
  },
  {
    path: routes.shiftandschedule,
    element: <Shiftandschedule />,
    route: Route,
  },
  {
    path: routes.subscriber,
    element: <Subscriber />,
    route: Route,
  },
  {
    path: routes.rewardpoints,
    element: <RewardPoints />,
    route: Route,
  },
  {
    path: routes.rewardPointsDetails,
    element: <RewardPointsDetails />,
    route: Route,
  },
  {
    path: routes.shipment,
    element: <Shipment />,
    route: Route,
  },
  {
    path: routes.shipmentDetails,
    element: <ShipmentDetails />,
    route: Route,
  },
  {
    path: routes.requisitionManagement,
    element: <RequisitionManagement />,
    route: Route,
  },
];
export const authRoutes = [
  {
    path: routes.login,
    element: <Login />,
    route: Route,
  },
  {
    path: routes.register,
    element: <Register />,
    route: Route,
  },
  {
    path: routes.forgotPassword,
    element: <ForgotPassword />,
    route: Route,
  },
  {
    path: routes.resetPassword,
    element: <ResetPassword />,
    route: Route,
  },
  {
    path: routes.emailVerification,
    element: <EmailVerification />,
    route: Route,
  },
  {
    path: routes.twoStepVerification,
    element: <TwoStepVerification />,
    route: Route,
  },
  {
    path: routes.lockScreen,
    element: <LockScreen />,
    route: Route,
  },
  {
    path: routes.success,
    element: <Success />,
    route: Route,
  },
  {
    path: routes.generalInvoice1,
    element: <GeneralInvoice1 />,
    route: Route,
  },
  {
    path: routes.generalInvoice2,
    element: <GeneralInvoice2 />,
    route: Route,
  },
  {
    path: routes.generalInvoice3,
    element: <GeneralInvoice3 />,
    route: Route,
  },
  {
    path: routes.generalInvoice4,
    element: <GeneralInvoice4 />,
    route: Route,
  },
  {
    path: routes.generalInvoice5,
    element: <GeneralInvoice5 />,
    route: Route,
  },
  {
    path: routes.generalInvoice6,
    element: <GeneralInvoice6 />,
    route: Route,
  },
  {
    path: routes.generalInvoice7,
    element: <GeneralInvoice7 />,
    route: Route,
  },
  {
    path: routes.generalInvoice8,
    element: <GeneralInvoice8 />,
    route: Route,
  },
  {
    path: routes.generalInvoice9,
    element: <GeneralInvoice9 />,
    route: Route,
  },
  {
    path: routes.generalInvoice10,
    element: <GeneralInvoice10 />,
    route: Route,
  },
  {
    path: routes.busBookingInvoice,
    element: <BusBookingInvoice />,
    route: Route,
  },
  {
    path: routes.coffeeShopInvoice,
    element: <CoffeeShopInvoice />,
    route: Route,
  },
  {
    path: routes.domainHostingInvoice,
    element: <DomainHostingInvoice />,
    route: Route,
  },
  {
    path: routes.ecommerceInvoice,
    element: <EcommerceInvoice />,
    route: Route,
  },
  {
    path: routes.fitnessCenterInvoice,
    element: <FitnessCenterInvoice />,
    route: Route,
  },
  {
    path: routes.flightBookingInvoice,
    element: <FlightBookingInvoice />,
    route: Route,
  },
  {
    path: routes.hotelBookingInvoice,
    element: <HotelBookingInvoice />,
    route: Route,
  },
  {
    path: routes.internetBillingInvoice,
    element: <InternetBillingInvoice />,
    route: Route,
  },
  {
    path: routes.invoiceMedical,
    element: <InvoiceMedical />,
    route: Route,
  },
  {
    path: routes.moneyExchangeInvoice,
    element: <MoneyExchangeInvoice />,
    route: Route,
  },
  {
    path: routes.moneyExchangeInvoice,
    element: <MoneyExchangeInvoice />,
    route: Route,
  },
  {
    path: routes.movieTicketBookingInvoice,
    element: <MovieTicketBookingInvoice />,
    route: Route,
  },
  {
    path: routes.restaurantsInvoice,
    element: <RestaurantsInvoice />,
    route: Route,
  },
  {
    path: routes.studentBillingInvoice,
    element: <StudentBillingInvoice />,
    route: Route,
  },
  {
    path: routes.trainTicketInvoice,
    element: <TrainTicketInvoice />,
    route: Route,
  },
  {
    path: routes.trainTicketInvoice,
    element: <TrainTicketInvoice />,
    route: Route,
  },
  {
    path: routes.receiptInvoice1,
    element: <ReceiptInvoice1 />,
    route: Route,
  },
  {
    path: routes.receiptInvoice2,
    element: <ReceiptInvoice2 />,
    route: Route,
  },
  {
    path: routes.receiptInvoice3,
    element: <ReceiptInvoice3 />,
    route: Route,
  },
  {
    path: routes.receiptInvoice4,
    element: <ReceiptInvoice4 />,
    route: Route,
  },
  {
    path: routes.comingSoon,
    element: <ComingSoon />,
    route: Route,
  },
  {
    path: routes.underMaintenance,
    element: <UnderMaintenance />,
    route: Route,
  },
  {
    path: routes.underConstruction,
    element: <UnderMaintenance />,
    route: Route,
  },
  {
    path: routes.error404,
    element: <Error404 />,
    route: Route,
  },
  {
    path: routes.error500,
    element: <Error500 />,
    route: Route,
  },
];
