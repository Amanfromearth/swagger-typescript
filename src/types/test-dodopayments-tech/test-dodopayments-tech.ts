/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

export enum TimeInterval {
  Day = "Day",
  Week = "Week",
  Month = "Month",
  Year = "Year",
}

/** Represents the different categories of taxation applicable to various products and services. */
export enum TaxCategory {
  DigitalProducts = "digital_products",
  Saas = "saas",
  EBook = "e_book",
  Edtech = "edtech",
}

export enum SubscriptionStatus {
  Pending = "pending",
  Active = "active",
  OnHold = "on_hold",
  Cancelled = "cancelled",
  Failed = "failed",
  Expired = "expired",
}

export enum RefundStatus {
  Succeeded = "succeeded",
  Failed = "failed",
  Pending = "pending",
  Review = "review",
}

/** Proration Billing Mode */
export enum ProrationBillingMode {
  ProratedImmediately = "prorated_immediately",
  FullImmediately = "full_immediately",
  DifferenceImmediately = "difference_immediately",
}

export enum PayoutStatus {
  NotInitiated = "not_initiated",
  InProgress = "in_progress",
  OnHold = "on_hold",
  Failed = "failed",
  Success = "success",
}

export enum PaymentMethodTypes {
  Credit = "credit",
  Debit = "debit",
  UpiCollect = "upi_collect",
  UpiIntent = "upi_intent",
  ApplePay = "apple_pay",
  Cashapp = "cashapp",
  GooglePay = "google_pay",
  Multibanco = "multibanco",
  BancontactCard = "bancontact_card",
  Eps = "eps",
  Ideal = "ideal",
  Przelewy24 = "przelewy24",
  Paypal = "paypal",
  Affirm = "affirm",
  Klarna = "klarna",
  Sepa = "sepa",
  Ach = "ach",
  AmazonPay = "amazon_pay",
  AfterpayClearpay = "afterpay_clearpay",
}

export enum PaymentMethod {
  Card = "card",
  CardRedirect = "card_redirect",
  PayLater = "pay_later",
  Wallet = "wallet",
  BankRedirect = "bank_redirect",
  BankTransfer = "bank_transfer",
  Crypto = "crypto",
  BankDebit = "bank_debit",
  Reward = "reward",
  RealTimePayment = "real_time_payment",
  Upi = "upi",
  Voucher = "voucher",
  GiftCard = "gift_card",
  OpenBanking = "open_banking",
  MobilePayment = "mobile_payment",
}

export enum LicenseKeyStatus {
  Active = "active",
  Expired = "expired",
  Disabled = "disabled",
}

export enum IntentStatus {
  Succeeded = "succeeded",
  Failed = "failed",
  Cancelled = "cancelled",
  Processing = "processing",
  RequiresCustomerAction = "requires_customer_action",
  RequiresMerchantAction = "requires_merchant_action",
  RequiresPaymentMethod = "requires_payment_method",
  RequiresConfirmation = "requires_confirmation",
  RequiresCapture = "requires_capture",
  PartiallyCaptured = "partially_captured",
  PartiallyCapturedAndCapturable = "partially_captured_and_capturable",
}

export enum FilterOperator {
  Equals = "equals",
  NotEquals = "not_equals",
  GreaterThan = "greater_than",
  GreaterThanOrEquals = "greater_than_or_equals",
  LessThan = "less_than",
  LessThanOrEquals = "less_than_or_equals",
  Contains = "contains",
  DoesNotContain = "does_not_contain",
}

/** Event types for Dodo events */
export enum EventType {
  PaymentSucceeded = "payment.succeeded",
  PaymentFailed = "payment.failed",
  PaymentProcessing = "payment.processing",
  PaymentCancelled = "payment.cancelled",
  RefundSucceeded = "refund.succeeded",
  RefundFailed = "refund.failed",
  DisputeOpened = "dispute.opened",
  DisputeExpired = "dispute.expired",
  DisputeAccepted = "dispute.accepted",
  DisputeCancelled = "dispute.cancelled",
  DisputeChallenged = "dispute.challenged",
  DisputeWon = "dispute.won",
  DisputeLost = "dispute.lost",
  SubscriptionActive = "subscription.active",
  SubscriptionRenewed = "subscription.renewed",
  SubscriptionOnHold = "subscription.on_hold",
  SubscriptionCancelled = "subscription.cancelled",
  SubscriptionFailed = "subscription.failed",
  SubscriptionExpired = "subscription.expired",
  SubscriptionPlanChanged = "subscription.plan_changed",
  SubscriptionUpdated = "subscription.updated",
  LicenseKeyCreated = "license_key.created",
}

export enum DisputeStatus {
  DisputeOpened = "dispute_opened",
  DisputeExpired = "dispute_expired",
  DisputeAccepted = "dispute_accepted",
  DisputeCancelled = "dispute_cancelled",
  DisputeChallenged = "dispute_challenged",
  DisputeWon = "dispute_won",
  DisputeLost = "dispute_lost",
}

export enum DisputeStage {
  PreDispute = "pre_dispute",
  Dispute = "dispute",
  PreArbitration = "pre_arbitration",
}

export enum DiscountType {
  Percentage = "percentage",
}

export enum CustomerLedgerEventType {
  Payment = "payment",
  PaymentReversal = "payment_reversal",
  Refund = "refund",
  RefundReversal = "refund_reversal",
  Dispute = "dispute",
  DisputeReversal = "dispute_reversal",
  MerchantAdjustment = "merchant_adjustment",
}

export enum CustomerLedgerEntryType {
  Credit = "credit",
  Debit = "debit",
}

export enum Currency {
  AED = "AED",
  ALL = "ALL",
  AMD = "AMD",
  ANG = "ANG",
  AOA = "AOA",
  ARS = "ARS",
  AUD = "AUD",
  AWG = "AWG",
  AZN = "AZN",
  BAM = "BAM",
  BBD = "BBD",
  BDT = "BDT",
  BGN = "BGN",
  BHD = "BHD",
  BIF = "BIF",
  BMD = "BMD",
  BND = "BND",
  BOB = "BOB",
  BRL = "BRL",
  BSD = "BSD",
  BWP = "BWP",
  BYN = "BYN",
  BZD = "BZD",
  CAD = "CAD",
  CHF = "CHF",
  CLP = "CLP",
  CNY = "CNY",
  COP = "COP",
  CRC = "CRC",
  CUP = "CUP",
  CVE = "CVE",
  CZK = "CZK",
  DJF = "DJF",
  DKK = "DKK",
  DOP = "DOP",
  DZD = "DZD",
  EGP = "EGP",
  ETB = "ETB",
  EUR = "EUR",
  FJD = "FJD",
  FKP = "FKP",
  GBP = "GBP",
  GEL = "GEL",
  GHS = "GHS",
  GIP = "GIP",
  GMD = "GMD",
  GNF = "GNF",
  GTQ = "GTQ",
  GYD = "GYD",
  HKD = "HKD",
  HNL = "HNL",
  HRK = "HRK",
  HTG = "HTG",
  HUF = "HUF",
  IDR = "IDR",
  ILS = "ILS",
  INR = "INR",
  IQD = "IQD",
  JMD = "JMD",
  JOD = "JOD",
  JPY = "JPY",
  KES = "KES",
  KGS = "KGS",
  KHR = "KHR",
  KMF = "KMF",
  KRW = "KRW",
  KWD = "KWD",
  KYD = "KYD",
  KZT = "KZT",
  LAK = "LAK",
  LBP = "LBP",
  LKR = "LKR",
  LRD = "LRD",
  LSL = "LSL",
  LYD = "LYD",
  MAD = "MAD",
  MDL = "MDL",
  MGA = "MGA",
  MKD = "MKD",
  MMK = "MMK",
  MNT = "MNT",
  MOP = "MOP",
  MRU = "MRU",
  MUR = "MUR",
  MVR = "MVR",
  MWK = "MWK",
  MXN = "MXN",
  MYR = "MYR",
  MZN = "MZN",
  NAD = "NAD",
  NGN = "NGN",
  NIO = "NIO",
  NOK = "NOK",
  NPR = "NPR",
  NZD = "NZD",
  OMR = "OMR",
  PAB = "PAB",
  PEN = "PEN",
  PGK = "PGK",
  PHP = "PHP",
  PKR = "PKR",
  PLN = "PLN",
  PYG = "PYG",
  QAR = "QAR",
  RON = "RON",
  RSD = "RSD",
  RUB = "RUB",
  RWF = "RWF",
  SAR = "SAR",
  SBD = "SBD",
  SCR = "SCR",
  SEK = "SEK",
  SGD = "SGD",
  SHP = "SHP",
  SLE = "SLE",
  SLL = "SLL",
  SOS = "SOS",
  SRD = "SRD",
  SSP = "SSP",
  STN = "STN",
  SVC = "SVC",
  SZL = "SZL",
  THB = "THB",
  TND = "TND",
  TOP = "TOP",
  TRY = "TRY",
  TTD = "TTD",
  TWD = "TWD",
  TZS = "TZS",
  UAH = "UAH",
  UGX = "UGX",
  USD = "USD",
  UYU = "UYU",
  UZS = "UZS",
  VES = "VES",
  VND = "VND",
  VUV = "VUV",
  WST = "WST",
  XAF = "XAF",
  XCD = "XCD",
  XOF = "XOF",
  XPF = "XPF",
  YER = "YER",
  ZAR = "ZAR",
  ZMW = "ZMW",
}

/** ISO country code alpha2 variant */
export enum CountryCodeAlpha2 {
  AF = "AF",
  AX = "AX",
  AL = "AL",
  DZ = "DZ",
  AS = "AS",
  AD = "AD",
  AO = "AO",
  AI = "AI",
  AQ = "AQ",
  AG = "AG",
  AR = "AR",
  AM = "AM",
  AW = "AW",
  AU = "AU",
  AT = "AT",
  AZ = "AZ",
  BS = "BS",
  BH = "BH",
  BD = "BD",
  BB = "BB",
  BY = "BY",
  BE = "BE",
  BZ = "BZ",
  BJ = "BJ",
  BM = "BM",
  BT = "BT",
  BO = "BO",
  BQ = "BQ",
  BA = "BA",
  BW = "BW",
  BV = "BV",
  BR = "BR",
  IO = "IO",
  BN = "BN",
  BG = "BG",
  BF = "BF",
  BI = "BI",
  KH = "KH",
  CM = "CM",
  CA = "CA",
  CV = "CV",
  KY = "KY",
  CF = "CF",
  TD = "TD",
  CL = "CL",
  CN = "CN",
  CX = "CX",
  CC = "CC",
  CO = "CO",
  KM = "KM",
  CG = "CG",
  CD = "CD",
  CK = "CK",
  CR = "CR",
  CI = "CI",
  HR = "HR",
  CU = "CU",
  CW = "CW",
  CY = "CY",
  CZ = "CZ",
  DK = "DK",
  DJ = "DJ",
  DM = "DM",
  DO = "DO",
  EC = "EC",
  EG = "EG",
  SV = "SV",
  GQ = "GQ",
  ER = "ER",
  EE = "EE",
  ET = "ET",
  FK = "FK",
  FO = "FO",
  FJ = "FJ",
  FI = "FI",
  FR = "FR",
  GF = "GF",
  PF = "PF",
  TF = "TF",
  GA = "GA",
  GM = "GM",
  GE = "GE",
  DE = "DE",
  GH = "GH",
  GI = "GI",
  GR = "GR",
  GL = "GL",
  GD = "GD",
  GP = "GP",
  GU = "GU",
  GT = "GT",
  GG = "GG",
  GN = "GN",
  GW = "GW",
  GY = "GY",
  HT = "HT",
  HM = "HM",
  VA = "VA",
  HN = "HN",
  HK = "HK",
  HU = "HU",
  IS = "IS",
  IN = "IN",
  ID = "ID",
  IR = "IR",
  IQ = "IQ",
  IE = "IE",
  IM = "IM",
  IL = "IL",
  IT = "IT",
  JM = "JM",
  JP = "JP",
  JE = "JE",
  JO = "JO",
  KZ = "KZ",
  KE = "KE",
  KI = "KI",
  KP = "KP",
  KR = "KR",
  KW = "KW",
  KG = "KG",
  LA = "LA",
  LV = "LV",
  LB = "LB",
  LS = "LS",
  LR = "LR",
  LY = "LY",
  LI = "LI",
  LT = "LT",
  LU = "LU",
  MO = "MO",
  MK = "MK",
  MG = "MG",
  MW = "MW",
  MY = "MY",
  MV = "MV",
  ML = "ML",
  MT = "MT",
  MH = "MH",
  MQ = "MQ",
  MR = "MR",
  MU = "MU",
  YT = "YT",
  MX = "MX",
  FM = "FM",
  MD = "MD",
  MC = "MC",
  MN = "MN",
  ME = "ME",
  MS = "MS",
  MA = "MA",
  MZ = "MZ",
  MM = "MM",
  NA = "NA",
  NR = "NR",
  NP = "NP",
  NL = "NL",
  NC = "NC",
  NZ = "NZ",
  NI = "NI",
  NE = "NE",
  NG = "NG",
  NU = "NU",
  NF = "NF",
  MP = "MP",
  NO = "NO",
  OM = "OM",
  PK = "PK",
  PW = "PW",
  PS = "PS",
  PA = "PA",
  PG = "PG",
  PY = "PY",
  PE = "PE",
  PH = "PH",
  PN = "PN",
  PL = "PL",
  PT = "PT",
  PR = "PR",
  QA = "QA",
  RE = "RE",
  RO = "RO",
  RU = "RU",
  RW = "RW",
  BL = "BL",
  SH = "SH",
  KN = "KN",
  LC = "LC",
  MF = "MF",
  PM = "PM",
  VC = "VC",
  WS = "WS",
  SM = "SM",
  ST = "ST",
  SA = "SA",
  SN = "SN",
  RS = "RS",
  SC = "SC",
  SL = "SL",
  SG = "SG",
  SX = "SX",
  SK = "SK",
  SI = "SI",
  SB = "SB",
  SO = "SO",
  ZA = "ZA",
  GS = "GS",
  SS = "SS",
  ES = "ES",
  LK = "LK",
  SD = "SD",
  SR = "SR",
  SJ = "SJ",
  SZ = "SZ",
  SE = "SE",
  CH = "CH",
  SY = "SY",
  TW = "TW",
  TJ = "TJ",
  TZ = "TZ",
  TH = "TH",
  TL = "TL",
  TG = "TG",
  TK = "TK",
  TO = "TO",
  TT = "TT",
  TN = "TN",
  TR = "TR",
  TM = "TM",
  TC = "TC",
  TV = "TV",
  UG = "UG",
  UA = "UA",
  AE = "AE",
  GB = "GB",
  UM = "UM",
  US = "US",
  UY = "UY",
  UZ = "UZ",
  VU = "VU",
  VE = "VE",
  VN = "VN",
  VG = "VG",
  VI = "VI",
  WF = "WF",
  EH = "EH",
  YE = "YE",
  ZM = "ZM",
  ZW = "ZW",
}

export enum Conjunction {
  And = "and",
  Or = "or",
}

export enum CheckoutTheme {
  Dark = "dark",
  Light = "light",
  System = "system",
}

export enum BrandVerificationStatus {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum AggregationType {
  Count = "count",
  Sum = "sum",
  Max = "max",
  Last = "last",
}

export interface ActivateLicenseKeyProductInfo {
  /** Name of the product, if set by the merchant. */
  name?: string | null;
  /** Unique identifier for the product. */
  product_id: string;
}

export interface ActivateLicenseKeyRequest {
  license_key: string;
  name: string;
}

export interface ActivateLicenseKeyResponse {
  /** Business ID */
  business_id: string;
  /**
   * Creation timestamp
   * @format date-time
   * @example "2024-01-01T00:00:00Z"
   */
  created_at: string;
  /** Limited customer details associated with the license key. */
  customer: CustomerLimitedDetailsResponse;
  /**
   * License key instance ID
   * @example "lki_123"
   */
  id: string;
  /**
   * Associated license key ID
   * @example "lic_123"
   */
  license_key_id: string;
  /**
   * Instance name
   * @example "Production Server 1"
   */
  name: string;
  /** Related product info. Present if the license key is tied to a product. */
  product: ActivateLicenseKeyProductInfo;
}

/** Add Meter To Price */
export interface AddMeterToPrice {
  /** Meter description. Will ignored on Request, but will be shown in response */
  description?: string | null;
  /** @format int64 */
  free_threshold?: number | null;
  /** Meter measurement unit. Will ignored on Request, but will be shown in response */
  measurement_unit?: string | null;
  meter_id: string;
  /** Meter name. Will ignored on Request, but will be shown in response */
  name?: string | null;
  /**
   * The price per unit in lowest denomination. Must be greater than zero. Supports up to 5 digits before decimal point and 12 decimal places.
   * @example "10.50"
   */
  price_per_unit: string;
}

export interface AdditionalDoc {
  /** @format uuid */
  file_id: string;
  file_name: string;
}

/**
 * Addon Cart Response Item
 * Response struct representing subscription details
 */
export interface AddonCartResponseItem {
  addon_id: string;
  /** @format int32 */
  quantity: number;
}

export interface AddonResponse {
  /** Unique identifier for the business to which the addon belongs. */
  business_id: string;
  /**
   * Created time
   * @format date-time
   */
  created_at: string;
  /** Currency of the Addon */
  currency: Currency;
  /** Optional description of the Addon */
  description?: string | null;
  /** id of the Addon */
  id: string;
  /** Image of the Addon */
  image?: string | null;
  /** Name of the Addon */
  name: string;
  /**
   * Amount of the addon
   * @format int32
   */
  price: number;
  /** Tax category applied to this Addon */
  tax_category: TaxCategory;
  /**
   * Updated time
   * @format date-time
   */
  updated_at: string;
}

export interface AddonsListResponse {
  items: AddonResponse[];
}

/** Attach Addon Request */
export interface AttachAddonReq {
  addon_id: string;
  /**
   * @format int32
   * @min 0
   */
  quantity: number;
}

/** Attach Existing Customer */
export interface AttachExistingCustomer {
  customer_id: string;
}

export interface BillingAddress {
  /** City name */
  city?: string | null;
  /** Two-letter ISO country code (ISO 3166-1 alpha-2) */
  country: CountryCodeAlpha2;
  /** State or province name */
  state?: string | null;
  /** Street address including house number and unit/apartment if applicable */
  street?: string | null;
  /** Postal code or ZIP code */
  zipcode?: string | null;
}

export interface BrandResponse {
  brand_id: string;
  business_id: string;
  description?: string | null;
  enabled: boolean;
  image?: string | null;
  name?: string | null;
  /** Incase the brand verification fails or is put on hold */
  reason_for_hold?: string | null;
  statement_descriptor: string;
  support_email?: string | null;
  url?: string | null;
  verification_enabled: boolean;
  verification_status: BrandVerificationStatus;
}

export interface ChangePlanPreviewResponse {
  immediate_charge: ImmediateCharge;
  /** Response struct representing subscription details */
  new_plan: SubscriptionResponse;
}

/** Checkout Session Billing Address */
export interface CheckoutSessionBillingAddress {
  /** City name */
  city?: string | null;
  /** Two-letter ISO country code (ISO 3166-1 alpha-2) */
  country: CountryCodeAlpha2;
  /** State or province name */
  state?: string | null;
  /** Street address including house number and unit/apartment if applicable */
  street?: string | null;
  /** Postal code or ZIP code */
  zipcode?: string | null;
}

/** Checkout Session Customization */
export interface CheckoutSessionCustomization {
  /** Force the checkout interface to render in a specific language (e.g. `en`, `es`) */
  force_language?: string | null;
  /**
   * Show on demand tag
   *
   * Default is true
   */
  show_on_demand_tag?: boolean;
  /**
   * Show order details by default
   *
   * Default is true
   */
  show_order_details?: boolean;
  /**
   * Theme of the page
   *
   * Default is `System`.
   */
  theme?: CheckoutTheme;
}

/** Checkout Session Flags */
export interface CheckoutSessionFlags {
  /**
   * if customer is allowed to change currency, set it to true
   *
   * Default is true
   */
  allow_currency_selection?: boolean;
  allow_customer_editing_city?: boolean;
  allow_customer_editing_country?: boolean;
  allow_customer_editing_email?: boolean;
  allow_customer_editing_name?: boolean;
  allow_customer_editing_state?: boolean;
  allow_customer_editing_street?: boolean;
  allow_customer_editing_zipcode?: boolean;
  /**
   * If the customer is allowed to apply discount code, set it to true.
   *
   * Default is true
   */
  allow_discount_code?: boolean;
  /**
   * If phone number is collected from customer, set it to rue
   *
   * Default is true
   */
  allow_phone_number_collection?: boolean;
  /**
   * If the customer is allowed to add tax id, set it to true
   *
   * Default is true
   */
  allow_tax_id?: boolean;
  /**
   * Set to true if a new customer object should be created.
   * By default email is used to find an existing customer to attach the session to
   *
   * Default is false
   */
  always_create_new_customer?: boolean;
  /**
   * If true, redirects the customer immediately after payment completion
   *
   * Default is false
   */
  redirect_immediately?: boolean;
}

export interface CreateAddonRequest {
  /** The currency of the Addon */
  currency: Currency;
  /** Optional description of the Addon */
  description?: string | null;
  /** Name of the Addon */
  name: string;
  /**
   * Amount of the addon
   * @format int32
   */
  price: number;
  /** Tax category applied to this Addon */
  tax_category: TaxCategory;
}

export interface CreateBrandRequest {
  description?: string | null;
  name?: string | null;
  statement_descriptor?: string | null;
  support_email?: string | null;
  url?: string | null;
}

export interface CreateCheckoutSessionRequest {
  /**
   * Customers will never see payment methods that are not in this list.
   * However, adding a method here does not guarantee customers will see it.
   * Availability still depends on other factors (e.g., customer location, merchant settings).
   *
   * Disclaimar: Always provide 'credit' and 'debit' as a fallback.
   * If all payment methods are unavailable, checkout session will fail.
   * @uniqueItems true
   */
  allowed_payment_method_types?: any[] | null;
  /** Billing address information for the session */
  billing_address?: null | CheckoutSessionBillingAddress;
  /** This field is ingored if adaptive pricing is disabled */
  billing_currency?: null | Currency;
  /** If confirm is true, all the details will be finalized. If required data is missing, an API error is thrown. */
  confirm?: boolean;
  /** Customer details for the session */
  customer?: null | CustomerRequest;
  /** Customization for the checkout session page */
  customization?: CheckoutSessionCustomization;
  discount_code?: string | null;
  feature_flags?: CheckoutSessionFlags;
  /** Override merchant default 3DS behaviour for this session */
  force_3ds?: boolean | null;
  /** Additional metadata associated with the payment. Defaults to empty if not provided. */
  metadata?: null | Metadata;
  /** If true, only zipcode is required when confirm is true; other address fields remain optional */
  minimal_address?: boolean;
  /**
   * Optional payment method ID to use for this checkout session.
   * Only allowed when `confirm` is true.
   * If provided, existing customer id must also be provided.
   */
  payment_method_id?: string | null;
  product_cart: ProductItemReq[];
  /** The url to redirect after payment failure or success. */
  return_url?: string | null;
  /**
   * If true, returns a shortened checkout URL.
   * Defaults to false if not specified.
   */
  short_link?: boolean;
  /** Display saved payment methods of a returning customer False by default */
  show_saved_payment_methods?: boolean;
  subscription_data?: null | SubscriptionData;
}

export interface CreateCustomerPortalSessionResponse {
  link: string;
}

export interface CreateCustomerRequest {
  email: string;
  /** Additional metadata for the customer */
  metadata?: Metadata;
  name: string;
  phone_number?: string | null;
}

/** Create Digital Product Delivery Request */
export interface CreateDigitalProductDeliveryRequest {
  /** External URL to digital product */
  external_url?: string | null;
  /** Instructions to download and use the digital product */
  instructions?: string | null;
}

/**
 * Request body for creating a discount.
 *
 * `code` is optional; if not provided, we generate a random 16-char code.
 */
export interface CreateDiscountRequest {
  /**
   * The discount amount.
   *
   * - If `discount_type` is **not** `percentage`, `amount` is in **USD cents**. For example, `100` means `$1.00`.
   *   Only USD is allowed.
   * - If `discount_type` **is** `percentage`, `amount` is in **basis points**. For example, `540` means `5.4%`.
   *
   * Must be at least 1.
   * @format int32
   */
  amount: number;
  /**
   * Optionally supply a code (will be uppercased).
   * - Must be at least 3 characters if provided.
   * - If omitted, a random 16-character code is generated.
   */
  code?: string | null;
  /**
   * When the discount expires, if ever.
   * @format date-time
   */
  expires_at?: string | null;
  name?: string | null;
  /** List of product IDs to restrict usage (if any). */
  restricted_to?: any[] | null;
  /**
   * Number of subscription billing cycles this discount is valid for.
   * If not provided, the discount will be applied indefinitely to
   * all recurring payments related to the subscription.
   * @format int32
   */
  subscription_cycles?: number | null;
  /** The discount type (e.g. `percentage`, `flat`, or `flat_per_unit`). */
  type: DiscountType;
  /**
   * How many times this discount can be used (if any).
   * Must be >= 1 if provided.
   * @format int32
   */
  usage_limit?: number | null;
}

export interface CreateMeterRequest {
  /** Aggregation configuration for the meter */
  aggregation: MeterAggregation;
  /** Optional description of the meter */
  description?: string | null;
  /** Event name to track */
  event_name: string;
  /** Optional filter to apply to the meter */
  filter?: null | MeterFilter;
  /** measurement unit */
  measurement_unit: string;
  /** Name of the meter */
  name: string;
}

/** Create New Customer */
export interface CreateNewCustomer {
  /**
   * When false, the most recently created customer object with the given email is used if exists.
   * When true, a new customer object is always created
   * False by default
   */
  create_new_customer?: boolean;
  email: string;
  name: string;
  phone_number?: string | null;
}

/** Create One-Time Payment Request */
export interface CreateOneTimePaymentRequest {
  /**
   * List of payment methods allowed during checkout.
   *
   * Customers will **never** see payment methods that are **not** in this list.
   * However, adding a method here **does not guarantee** customers will see it.
   * Availability still depends on other factors (e.g., customer location, merchant settings).
   * @uniqueItems true
   */
  allowed_payment_method_types?: any[] | null;
  /** Billing address details for the payment */
  billing: BillingAddress;
  /**
   * Fix the currency in which the end customer is billed.
   * If Dodo Payments cannot support that currency for this transaction, it will not proceed
   */
  billing_currency?: null | Currency;
  /** Customer information for the payment */
  customer: CustomerRequest;
  /** Discount Code to apply to the transaction */
  discount_code?: string | null;
  /** Override merchant default 3DS behaviour for this payment */
  force_3ds?: boolean | null;
  /**
   * Additional metadata associated with the payment.
   * Defaults to empty if not provided.
   */
  metadata?: Metadata;
  /** Whether to generate a payment link. Defaults to false if not specified. */
  payment_link?: boolean | null;
  /**
   * Optional payment method ID to use for this payment.
   * If provided, customer_id must also be provided.
   * The payment method will be validated for eligibility with the payment's currency.
   */
  payment_method_id?: string | null;
  /** List of products in the cart. Must contain at least 1 and at most 100 items. */
  product_cart: OneTimeProductCartItemReq[];
  /**
   * If true, redirects the customer immediately after payment completion
   * False by default
   */
  redirect_immediately?: boolean;
  /**
   * Optional URL to redirect the customer after payment.
   * Must be a valid URL if provided.
   */
  return_url?: string | null;
  /**
   * If true, returns a shortened payment link.
   * Defaults to false if not specified.
   */
  short_link?: boolean | null;
  /**
   * Display saved payment methods of a returning customer
   * False by default
   */
  show_saved_payment_methods?: boolean;
  /** Tax ID in case the payment is B2B. If tax id validation fails the payment creation will fail */
  tax_id?: string | null;
}

/** Create One-Time Payment Response */
export interface CreateOneTimePaymentResponse {
  /**
   * Client secret used to load Dodo checkout SDK
   * NOTE : Dodo checkout SDK will be coming soon
   */
  client_secret: string;
  /** Limited details about the customer making the payment */
  customer: CustomerLimitedDetailsResponse;
  /** The discount id if discount is applied */
  discount_id?: string | null;
  /**
   * Expiry timestamp of the payment link
   * @format date-time
   */
  expires_on?: string | null;
  /** Additional metadata associated with the payment */
  metadata: Metadata;
  /** Unique identifier for the payment */
  payment_id: string;
  /** Optional URL to a hosted payment page */
  payment_link?: string | null;
  /** Optional list of products included in the payment */
  product_cart?: any[] | null;
  /**
   * Total amount of the payment in smallest currency unit (e.g. cents)
   * @format int32
   * @min 0
   */
  total_amount: number;
}

export interface CreateProductRequest {
  /** Addons available for subscription product */
  addons?: any[] | null;
  /** Brand id for the product, if not provided will default to primary brand */
  brand_id?: string | null;
  /** Optional description of the product */
  description?: string | null;
  /** Choose how you would like you digital product delivered */
  digital_product_delivery?: null | CreateDigitalProductDeliveryRequest;
  /** Optional message displayed during license key activation */
  license_key_activation_message?: string | null;
  /**
   * The number of times the license key can be activated.
   * Must be 0 or greater
   * @format int32
   */
  license_key_activations_limit?: number | null;
  /**
   * Duration configuration for the license key.
   * Set to null if you don't want the license key to expire.
   * For subscriptions, the lifetime of the license key is tied to the subscription period
   */
  license_key_duration?: null | LicenseKeyDuration;
  /**
   * When true, generates and sends a license key to your customer.
   * Defaults to false
   */
  license_key_enabled?: boolean | null;
  /** Additional metadata for the product */
  metadata?: Metadata;
  /** Name of the product */
  name: string;
  /** Price configuration for the product */
  price: Price;
  /** Tax category applied to this product */
  tax_category: TaxCategory;
}

export interface CreateRefundRequest {
  /** Partially Refund an Individual Item */
  items?: any[] | null;
  /** Additional metadata associated with the refund. */
  metadata?: Metadata;
  /** The unique identifier of the payment to be refunded. */
  payment_id: string;
  /** The reason for the refund, if any. Maximum length is 3000 characters. Optional. */
  reason?: string | null;
}

export interface CreateSessionResponse {
  /** Checkout url (None when payment_method_id is provided) */
  checkout_url?: string | null;
  /** The ID of the created checkout session */
  session_id: string;
}

export interface CreateShortLinkRequest {
  /** Slug for the short link. */
  slug: string;
  /**
   * Static Checkout URL parameters to apply to the resulting
   * short URL.
   */
  static_checkout_params?: object | null;
}

export interface CreateSubscriptionChargeRequest {
  /**
   * Whether adaptive currency fees should be included in the product_price (true) or added on top (false).
   * This field is ignored if adaptive pricing is not enabled for the business.
   */
  adaptive_currency_fees_inclusive?: boolean | null;
  /** Specify how customer balance is used for the payment */
  customer_balance_config?: null | CustomerBalanceConfig;
  /** Metadata for the payment. If not passed, the metadata of the subscription will be taken */
  metadata?: null | Metadata;
  /** Optional currency of the product price. If not specified, defaults to the currency of the product. */
  product_currency?: null | Currency;
  /**
   * Optional product description override for billing and line items.
   * If not specified, the stored description of the product will be used.
   */
  product_description?: string | null;
  /**
   * The product price. Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * @format int32
   */
  product_price: number;
}

export interface CreateSubscriptionChargeResponse {
  payment_id: string;
}

/**
 * Request payload for creating a new subscription
 *
 * This struct represents the data required to create a new subscription in the system.
 * It includes details about the product, quantity, customer information, and billing details.
 */
export interface CreateSubscriptionRequest {
  /** Attach addons to this subscription */
  addons?: any[] | null;
  /**
   * List of payment methods allowed during checkout.
   *
   * Customers will **never** see payment methods that are **not** in this list.
   * However, adding a method here **does not guarantee** customers will see it.
   * Availability still depends on other factors (e.g., customer location, merchant settings).
   * @uniqueItems true
   */
  allowed_payment_method_types?: any[] | null;
  /** Billing address information for the subscription */
  billing: BillingAddress;
  /**
   * Fix the currency in which the end customer is billed.
   * If Dodo Payments cannot support that currency for this transaction, it will not proceed
   */
  billing_currency?: null | Currency;
  /** Customer details for the subscription */
  customer: CustomerRequest;
  /** Discount Code to apply to the subscription */
  discount_code?: string | null;
  /** Override merchant default 3DS behaviour for this subscription */
  force_3ds?: boolean | null;
  /**
   * Additional metadata for the subscription
   * Defaults to empty if not specified
   */
  metadata?: Metadata;
  on_demand?: null | OnDemandSubscriptionReq;
  /** List of one time products that will be bundled with the first payment for this subscription */
  one_time_product_cart?: any[] | null;
  /**
   * If true, generates a payment link.
   * Defaults to false if not specified.
   */
  payment_link?: boolean | null;
  /**
   * Optional payment method ID to use for this subscription.
   * If provided, customer_id must also be provided (via AttachExistingCustomer).
   * The payment method will be validated for eligibility with the subscription's currency.
   */
  payment_method_id?: string | null;
  /** Unique identifier of the product to subscribe to */
  product_id: string;
  /**
   * Number of units to subscribe for. Must be at least 1.
   * @format int32
   * @min 0
   */
  quantity: number;
  /**
   * If true, redirects the customer immediately after payment completion
   * False by default
   */
  redirect_immediately?: boolean;
  /** Optional URL to redirect after successful subscription creation */
  return_url?: string | null;
  /**
   * If true, returns a shortened payment link.
   * Defaults to false if not specified.
   */
  short_link?: boolean | null;
  /**
   * Display saved payment methods of a returning customer
   * False by default
   */
  show_saved_payment_methods?: boolean;
  /** Tax ID in case the payment is B2B. If tax id validation fails the payment creation will fail */
  tax_id?: string | null;
  /**
   * Optional trial period in days
   * If specified, this value overrides the trial period set in the product's price
   * Must be between 0 and 10000 days
   * @format int32
   */
  trial_period_days?: number | null;
}

export interface CreateSubscriptionResponse {
  /** Addons associated with this subscription */
  addons: AddonCartResponseItem[];
  /**
   * Client secret used to load Dodo checkout SDK
   * NOTE : Dodo checkout SDK will be coming soon
   */
  client_secret?: string | null;
  /** Customer details associated with this subscription */
  customer: CustomerLimitedDetailsResponse;
  /** The discount id if discount is applied */
  discount_id?: string | null;
  /**
   * Expiry timestamp of the payment link
   * @format date-time
   */
  expires_on?: string | null;
  /** Additional metadata associated with the subscription */
  metadata: Metadata;
  /** One time products associated with the purchase of subscription */
  one_time_product_cart?: any[] | null;
  /** First payment id for the subscription */
  payment_id: string;
  /** URL to checkout page */
  payment_link?: string | null;
  /**
   * Tax will be added to the amount and charged to the customer on each billing cycle
   * @format int32
   * @min 0
   */
  recurring_pre_tax_amount: number;
  /** Unique identifier for the subscription */
  subscription_id: string;
}

export interface CreateWebhookRequest {
  description?: string | null;
  /**
   * Create the webhook in a disabled state.
   *
   * Default is false
   */
  disabled?: boolean | null;
  /**
   * Filter events to the webhook.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: EventType[];
  /** Custom headers to be passed */
  headers?: object | null;
  /** The request's idempotency key */
  idempotency_key?: string | null;
  /**
   * Metadata to be passed to the webhook
   * Defaut is {}
   */
  metadata?: object | null;
  /**
   * @format int32
   * @min 0
   */
  rate_limit?: number | null;
  /** Url of the webhook */
  url: string;
}

export interface CustomerBalanceConfig {
  /** Allows Customer Credit to be purchased to settle payments */
  allow_customer_credits_purchase?: boolean | null;
  /** Allows Customer Credit Balance to be used to settle payments */
  allow_customer_credits_usage?: boolean | null;
}

export interface CustomerLedgerEntryRequest {
  /** @format int64 */
  amount: number;
  /** Currency of the wallet to adjust */
  currency: Currency;
  /** Type of ledger entry - credit or debit */
  entry_type: CustomerLedgerEntryType;
  /** Optional idempotency key to prevent duplicate entries */
  idempotency_key?: string | null;
  reason?: string | null;
}

export interface CustomerLimitedDetailsResponse {
  /** Unique identifier for the customer */
  customer_id: string;
  /** Email address of the customer */
  email: string;
  /** Additional metadata associated with the customer */
  metadata?: Metadata;
  /** Full name of the customer */
  name: string;
  /** Phone number of the customer */
  phone_number?: string | null;
}

export interface CustomerPaymentMethodCardSummary {
  card_issuing_country?: null | CountryCodeAlpha2;
  card_network?: string | null;
  card_type?: string | null;
  expiry_month?: string | null;
  expiry_year?: string | null;
  last4_digits?: string | null;
}

export interface CustomerPaymentMethodItem {
  card?: null | CustomerPaymentMethodCardSummary;
  /** @format date-time */
  last_used_at?: string | null;
  payment_method: PaymentMethod;
  payment_method_id: string;
  payment_method_type?: null | PaymentMethodTypes;
  recurring_enabled?: boolean | null;
}

/** Customer Request */
export type CustomerRequest = AttachExistingCustomer | NewCustomer;

export interface CustomerResponse {
  business_id: string;
  /** @format date-time */
  created_at: string;
  customer_id: string;
  email: string;
  /** Additional metadata for the customer */
  metadata?: Metadata;
  name: string;
  phone_number?: string | null;
}

export interface CustomerWalletResponse {
  /** @format int64 */
  balance: number;
  /** @format date-time */
  created_at: string;
  currency: Currency;
  customer_id: string;
  /** @format date-time */
  updated_at: string;
}

export interface CustomerWalletTransactionResponse {
  /** @format int64 */
  after_balance: number;
  /** @format int64 */
  amount: number;
  /** @format int64 */
  before_balance: number;
  business_id: string;
  /** @format date-time */
  created_at: string;
  currency: Currency;
  customer_id: string;
  event_type: CustomerLedgerEventType;
  id: string;
  is_credit: boolean;
  reason?: string | null;
  reference_object_id?: string | null;
}

export interface CustomerWalletTransactionsResponse {
  items: CustomerWalletTransactionResponse[];
}

export interface CustomerWalletsResponse {
  items: CustomerWalletResponse[];
  /**
   * Sum of all wallet balances converted to USD (in smallest unit)
   * @format int64
   */
  total_balance_usd: number;
}

export interface DeactivateLicenseKeyRequest {
  license_key: string;
  license_key_instance_id: string;
}

/** Digital Product Delivery */
export interface DigitalProductDelivery {
  /** External URL to digital product */
  external_url?: string | null;
  /** Uploaded files ids of digital product */
  files?: any[] | null;
  /** Instructions to download and use the digital product */
  instructions?: string | null;
}

/** Digital Product Delivery File */
export interface DigitalProductDeliveryFile {
  /** @format uuid */
  file_id: string;
  file_name: string;
  url: string;
}

/** Disable On Demand Request */
export interface DisableOnDemandReq {
  /** @format date-time */
  next_billing_date: string;
}

export interface DiscountResponse {
  /**
   * The discount amount.
   *
   * - If `discount_type` is `percentage`, this is in **basis points**
   *   (e.g., 540 => 5.4%).
   * - Otherwise, this is **USD cents** (e.g., 100 => `$1.00`).
   * @format int32
   */
  amount: number;
  /** The business this discount belongs to. */
  business_id: string;
  /** The discount code (up to 16 chars). */
  code: string;
  /**
   * Timestamp when the discount is created
   * @format date-time
   */
  created_at: string;
  /** The unique discount ID */
  discount_id: string;
  /**
   * Optional date/time after which discount is expired.
   * @format date-time
   */
  expires_at?: string | null;
  /** Name for the Discount */
  name?: string | null;
  /** List of product IDs to which this discount is restricted. */
  restricted_to: string[];
  /**
   * Number of subscription billing cycles this discount is valid for.
   * If not provided, the discount will be applied indefinitely to
   * all recurring payments related to the subscription.
   * @format int32
   */
  subscription_cycles?: number | null;
  /**
   * How many times this discount has been used.
   * @format int32
   */
  times_used: number;
  /** The type of discount, e.g. `percentage`, `flat`, or `flat_per_unit`. */
  type: DiscountType;
  /**
   * Usage limit for this discount, if any.
   * @format int32
   */
  usage_limit?: number | null;
}

export interface DisputeResponse {
  /** The amount involved in the dispute, represented as a string to accommodate precision. */
  amount: string;
  /** The unique identifier of the business involved in the dispute. */
  business_id: string;
  /**
   * The timestamp of when the dispute was created, in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the disputed amount, represented as an ISO 4217 currency code. */
  currency: string;
  /** The unique identifier of the dispute. */
  dispute_id: string;
  /** The current stage of the dispute process. */
  dispute_stage: DisputeStage;
  /** The current status of the dispute. */
  dispute_status: DisputeStatus;
  /** The unique identifier of the payment associated with the dispute. */
  payment_id: string;
  /** Remarks */
  remarks?: string | null;
}

export interface Event {
  business_id: string;
  customer_id: string;
  event_id: string;
  event_name: string;
  metadata?: null | EventMetadata;
  /** @format date-time */
  timestamp: string;
}

export interface EventInput {
  /** customer_id of the customer whose usage needs to be tracked */
  customer_id: string;
  /** Event Id acts as an idempotency key. Any subsequent requests with the same event_id will be ignored */
  event_id: string;
  /** Name of the event */
  event_name: string;
  /** Custom metadata. Only key value pairs are accepted, objects or arrays submitted will be rejected. */
  metadata?: null | EventMetadata;
  /**
   * Custom Timestamp. Defaults to current timestamp in UTC.
   * Timestamps that are older that 1 hour or after 5 mins, from current timestamp, will be rejected.
   * @format date-time
   */
  timestamp?: string | null;
}

/**
 * EventMetadata
 * Arbitrary key-value metadata. Values can be string, integer, number, or boolean.
 */
export type EventMetadata = Record<string, string | number | boolean>;

export interface FailedEvent {
  error: string;
  event_id: string;
}

/**
 * FilterType
 * Filter type - supports up to 3 levels of nesting (Level 1: conditions or Level 2 filters)
 */
export type FilterType =
  | {
      /**
       * Filter key to apply
       * @minLength 1
       * @maxLength 100
       */
      key: string;
      operator: FilterOperator;
      /**
       * Filter Value
       * Filter value - can be string, number, or boolean
       */
      value: string | number | boolean;
    }[]
  | {
      /**
       * Level 1 Clause
       * Level 1: Can be conditions or nested filters (2 more levels allowed)
       */
      clauses:
        | {
            /**
             * Filter key to apply
             * @minLength 1
             * @maxLength 100
             */
            key: string;
            operator: FilterOperator;
            /**
             * Filter Value
             * Filter value - can be string, number, or boolean
             */
            value: string | number | boolean;
          }[]
        | {
            /**
             * Level 2 Clause
             * Level 2: Can be conditions or nested filters (1 more level allowed)
             */
            clauses:
              | {
                  /**
                   * Filter key to apply
                   * @minLength 1
                   * @maxLength 100
                   */
                  key: string;
                  operator: FilterOperator;
                  /**
                   * Filter Value
                   * Filter value - can be string, number, or boolean
                   */
                  value: string | number | boolean;
                }[]
              | {
                  /**
                   * Level 3 Filter Conditions
                   * Level 3: Filter conditions only (max depth reached)
                   * @maxItems 10
                   * @minItems 1
                   */
                  clauses: {
                    /**
                     * Filter key to apply
                     * @minLength 1
                     * @maxLength 100
                     */
                    key: string;
                    operator: FilterOperator;
                    /**
                     * Filter Value
                     * Filter value - can be string, number, or boolean
                     */
                    value: string | number | boolean;
                  }[];
                  conjunction: Conjunction;
                }[];
            conjunction: Conjunction;
          }[];
      conjunction: Conjunction;
    }[];

export interface GetCheckoutSessionsStatus {
  /**
   * Created at timestamp
   * @format date-time
   */
  created_at: string;
  /** Customer email: prefers payment's customer, falls back to session */
  customer_email?: string | null;
  /** Customer name: prefers payment's customer, falls back to session */
  customer_name?: string | null;
  /** Id of the checkout session */
  id: string;
  /**
   * Id of the payment created by the checkout sessions.
   *
   * Null if checkout sessions is still at the details collection stage.
   */
  payment_id?: string | null;
  /**
   * status of the payment.
   *
   * Null if checkout sessions is still at the details collection stage.
   */
  payment_status?: null | IntentStatus;
}

export interface GetCustomersListResponse {
  items: CustomerResponse[];
}

export interface GetDiscountsListResponse {
  /** Array of active (non-deleted) discounts for the current page. */
  items: DiscountResponse[];
}

export interface GetDisputeResponse {
  /** The amount involved in the dispute, represented as a string to accommodate precision. */
  amount: string;
  /** The unique identifier of the business involved in the dispute. */
  business_id: string;
  /**
   * The timestamp of when the dispute was created, in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the disputed amount, represented as an ISO 4217 currency code. */
  currency: string;
  /** The customer who filed the dispute */
  customer: CustomerLimitedDetailsResponse;
  /** The unique identifier of the dispute. */
  dispute_id: string;
  /** The current stage of the dispute process. */
  dispute_stage: DisputeStage;
  /** The current status of the dispute. */
  dispute_status: DisputeStatus;
  /** The unique identifier of the payment associated with the dispute. */
  payment_id: string;
  /** Reason for the dispute */
  reason?: string | null;
  /** Remarks */
  remarks?: string | null;
}

export interface GetDisputesListResponse {
  items: ListDisputeResponse[];
}

export interface GetEventsQuery {
  /** Filter events by customer ID */
  customer_id?: string | null;
  /**
   * Filter events created before this timestamp
   * @format date-time
   */
  end?: string | null;
  /** Filter events by event name. If both event_name and meter_id are provided, they must match the meter's configured event_name */
  event_name?: string | null;
  /** Filter events by meter ID. When provided, only events that match the meter's event_name and filter criteria will be returned */
  meter_id?: string | null;
  /**
   * Page number (0-based, default: 0)
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /**
   * Number of events to return per page (default: 10)
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  /**
   * Filter events created after this timestamp
   * @format date-time
   */
  start?: string | null;
}

export interface GetEventsResponse {
  items: Event[];
}

export interface GetPaymentsListResponse {
  items: GetPaymentsListResponseItem[];
}

export interface GetPaymentsListResponseItem {
  brand_id: string;
  /** @format date-time */
  created_at: string;
  currency: Currency;
  customer: CustomerLimitedDetailsResponse;
  digital_products_delivered: boolean;
  metadata: Metadata;
  payment_id: string;
  payment_method?: string | null;
  payment_method_type?: string | null;
  status?: null | IntentStatus;
  subscription_id?: string | null;
  /** @format int32 */
  total_amount: number;
}

export interface GetPayoutsResponseList {
  items: PayoutsResponse[];
}

export interface GetProductResponse {
  /** Available Addons for subscription products */
  addons?: any[] | null;
  brand_id: string;
  /** Unique identifier for the business to which the product belongs. */
  business_id: string;
  /**
   * Timestamp when the product was created.
   * @format date-time
   */
  created_at: string;
  /** Description of the product, optional. */
  description?: string | null;
  digital_product_delivery?: null | DigitalProductDelivery;
  /** URL of the product image, optional. */
  image?: string | null;
  /** Indicates if the product is recurring (e.g., subscriptions). */
  is_recurring: boolean;
  /** Message sent upon license key activation, if applicable. */
  license_key_activation_message?: string | null;
  /**
   * Limit on the number of activations for the license key, if enabled.
   * @format int32
   */
  license_key_activations_limit?: number | null;
  /** Duration of the license key validity, if enabled. */
  license_key_duration?: null | LicenseKeyDuration;
  /** Indicates whether the product requires a license key. */
  license_key_enabled: boolean;
  /** Additional custom data associated with the product */
  metadata: Metadata;
  /** Name of the product, optional. */
  name?: string | null;
  /** Pricing information for the product. */
  price: Price;
  /** Unique identifier for the product. */
  product_id: string;
  /** Tax category associated with the product. */
  tax_category: TaxCategory;
  /**
   * Timestamp when the product was last updated.
   * @format date-time
   */
  updated_at: string;
}

export interface GetProductsListResponse {
  items: GetProductsListResponseItem[];
}

export interface GetProductsListResponseItem {
  /** Unique identifier for the business to which the product belongs. */
  business_id: string;
  /**
   * Timestamp when the product was created.
   * @format date-time
   */
  created_at: string;
  /** Currency of the price */
  currency?: null | Currency;
  /** Description of the product, optional. */
  description?: string | null;
  /** URL of the product image, optional. */
  image?: string | null;
  /** Indicates if the product is recurring (e.g., subscriptions). */
  is_recurring: boolean;
  /** Additional custom data associated with the product */
  metadata: Metadata;
  /** Name of the product, optional. */
  name?: string | null;
  /**
   * Price of the product, optional.
   *
   * The price is represented in the lowest denomination of the currency.
   * For example:
   * - In USD, a price of `$12.34` would be represented as `1234` (cents).
   * - In JPY, a price of `¥1500` would be represented as `1500` (yen).
   * - In INR, a price of `₹1234.56` would be represented as `123456` (paise).
   *
   * This ensures precision and avoids floating-point rounding errors.
   * @format int32
   */
  price?: number | null;
  /** Details of the price */
  price_detail?: null | Price;
  /** Unique identifier for the product. */
  product_id: string;
  /** Tax category associated with the product. */
  tax_category: TaxCategory;
  /** Indicates if the price is tax inclusive */
  tax_inclusive?: boolean | null;
  /**
   * Timestamp when the product was last updated.
   * @format date-time
   */
  updated_at: string;
}

export interface GetRefundsListResponse {
  items: RefundListItem[];
}

export interface GetSubscriptionsListResponse {
  items: SubscriptionListResponseItem[];
}

/**
 * The value of the headers is returned in the `headers` field.
 *
 * Sensitive headers that have been redacted are returned in the sensitive
 * field.
 */
export interface GetWebhookHeadersResponse {
  /** List of headers configured */
  headers: Record<string, string>;
  /** Sensitive headers without the value */
  sensitive: string[];
}

export interface GetWebhookSecretResponse {
  secret: string;
}

export interface ImmediateCharge {
  line_items: LineItem[];
  summary: LineItemSummary;
}

export interface IngestEventsRequest {
  /**
   * List of events to be pushed
   * @maxItems 1000
   * @minItems 1
   */
  events: EventInput[];
}

export interface IngestEventsResponse {
  /** @min 0 */
  ingested_count: number;
}

/** License Key Duration */
export interface LicenseKeyDuration {
  /** @format int32 */
  count: number;
  interval: TimeInterval;
}

export interface LicenseKeyInstanceResponse {
  business_id: string;
  /**
   * @format date-time
   * @example "2024-01-01T00:00:00Z"
   */
  created_at: string;
  /** @example "lki_123" */
  id: string;
  /** @example "lic_123" */
  license_key_id: string;
  /** @example "Production Server 1" */
  name: string;
}

export interface LicenseKeyResponse {
  /**
   * The maximum number of activations allowed for this license key.
   * @format int32
   * @example 5
   */
  activations_limit?: number | null;
  /** The unique identifier of the business associated with the license key. */
  business_id: string;
  /**
   * The timestamp indicating when the license key was created, in UTC.
   * @format date-time
   * @example "2024-01-01T00:00:00Z"
   */
  created_at: string;
  /**
   * The unique identifier of the customer associated with the license key.
   * @example "cus_123"
   */
  customer_id: string;
  /**
   * The timestamp indicating when the license key expires, in UTC.
   * @format date-time
   * @example "2024-12-31T23:59:59Z"
   */
  expires_at?: string | null;
  /**
   * The unique identifier of the license key.
   * @example "lic_123"
   */
  id: string;
  /**
   * The current number of instances activated for this license key.
   * @format int32
   */
  instances_count: number;
  /** The license key string. */
  key: string;
  /** The unique identifier of the payment associated with the license key. */
  payment_id: string;
  /** The unique identifier of the product associated with the license key. */
  product_id: string;
  /** The current status of the license key (e.g., active, inactive, expired). */
  status: LicenseKeyStatus;
  /** The unique identifier of the subscription associated with the license key, if any. */
  subscription_id?: string | null;
}

export type LineItem =
  | {
      currency: Currency;
      description?: string | null;
      id: string;
      name?: string | null;
      product_id: string;
      /** @format double */
      proration_factor: number;
      /** @format int32 */
      quantity: number;
      /** @format int32 */
      tax?: number | null;
      tax_inclusive: boolean;
      /** @format float */
      tax_rate?: number | null;
      type: LineItemTypeEnum;
      /** @format int32 */
      unit_price: number;
    }
  | {
      currency: Currency;
      description?: string | null;
      id: string;
      name: string;
      /** @format double */
      proration_factor: number;
      /** @format int32 */
      quantity: number;
      /** @format int32 */
      tax?: number | null;
      /** Represents the different categories of taxation applicable to various products and services. */
      tax_category: TaxCategory;
      tax_inclusive: boolean;
      /** @format float */
      tax_rate: number;
      type: LineItemTypeEnum1;
      /** @format int32 */
      unit_price: number;
    }
  | {
      chargeable_units: string;
      currency: Currency;
      description?: string | null;
      /** @format int64 */
      free_threshold: number;
      id: string;
      name: string;
      price_per_unit: string;
      /** @format int32 */
      subtotal: number;
      /** @format int32 */
      tax?: number | null;
      tax_inclusive: boolean;
      /** @format float */
      tax_rate: number;
      type: LineItemTypeEnum2;
      units_consumed: string;
    };

export interface LineItemSummary {
  currency: Currency;
  /** @format int64 */
  customer_credits: number;
  /** @format int32 */
  settlement_amount: number;
  settlement_currency: Currency;
  /** @format int32 */
  settlement_tax?: number | null;
  /** @format int32 */
  tax?: number | null;
  /** @format int32 */
  total_amount: number;
}

export interface ListBrandsResponse {
  /** List of brands for this business */
  items: BrandResponse[];
}

export interface ListCustomerPaymentMethodsResponse {
  items: CustomerPaymentMethodItem[];
}

export interface ListDisputeResponse {
  /** The amount involved in the dispute, represented as a string to accommodate precision. */
  amount: string;
  /** The unique identifier of the business involved in the dispute. */
  business_id: string;
  /**
   * The timestamp of when the dispute was created, in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the disputed amount, represented as an ISO 4217 currency code. */
  currency: string;
  /** The unique identifier of the dispute. */
  dispute_id: string;
  /** The current stage of the dispute process. */
  dispute_stage: DisputeStage;
  /** The current status of the dispute. */
  dispute_status: DisputeStatus;
  /** The unique identifier of the payment associated with the dispute. */
  payment_id: string;
}

export interface ListLicenseKeyInstancesResponse {
  items: LicenseKeyInstanceResponse[];
}

export interface ListLicenseKeysResponse {
  items: LicenseKeyResponse[];
}

export interface ListMetersResponse {
  items: MeterResponse[];
}

export interface ListShortLinksResponse {
  items: ShortLinkItem[];
}

export interface ListUsageHistoryQueryParams {
  /**
   * Filter by end date (inclusive)
   * @format date-time
   */
  end_date?: string | null;
  /** Filter by specific meter ID */
  meter_id?: string | null;
  /**
   * Page number (default: 0)
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /**
   * Page size (default: 10, max: 100)
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  /**
   * Filter by start date (inclusive)
   * @format date-time
   */
  start_date?: string | null;
}

export interface ListUsageHistoryResponse {
  /** List of usage history items */
  items: UsageHistoryItem[];
}

export interface ListWebhooksResponse {
  /** List of webhoooks */
  data: WebhookDetails[];
  /** true if no more values are to be fetched. */
  done: boolean;
  /** Cursor pointing to the next paginated object */
  iterator?: string | null;
  /** Cursor pointing to the previous paginated object */
  prev_iterator?: string | null;
}

export type Metadata = Record<string, string>;

/** Meter Aggregation */
export interface MeterAggregation {
  /** Required when type is not COUNT */
  key?: string | null;
  /** Aggregation type for the meter */
  type: AggregationType;
}

/** Response struct representing usage-based meter cart details for a subscription */
export interface MeterCartResponseItem {
  currency: Currency;
  description?: string | null;
  /** @format int64 */
  free_threshold: number;
  measurement_unit: string;
  meter_id: string;
  name: string;
  /** @example "10.50" */
  price_per_unit: string;
}

/**
 * Meter Filter
 * A filter structure that combines multiple conditions with logical conjunctions (AND/OR).
 *
 * Supports up to 3 levels of nesting to create complex filter expressions.
 * Each filter has a conjunction (and/or) and clauses that can be either direct conditions or nested filters.
 */
export interface MeterFilter {
  /** Filter clauses - can be direct conditions or nested filters (up to 3 levels deep) */
  clauses: FilterType;
  /** Logical conjunction to apply between clauses (and/or) */
  conjunction: Conjunction;
}

export interface MeterResponse {
  aggregation: MeterAggregation;
  business_id: string;
  /** @format date-time */
  created_at: string;
  description?: string | null;
  event_name: string;
  filter?: null | MeterFilter;
  id: string;
  measurement_unit: string;
  name: string;
  /** @format date-time */
  updated_at: string;
}

export interface MeterUsageItem {
  /** Chargeable units (after free threshold) as string for precision */
  chargeable_units: string;
  /** Total units consumed as string for precision */
  consumed_units: string;
  /** Currency for the price per unit */
  currency: Currency;
  /**
   * Free threshold units for this meter
   * @format int64
   */
  free_threshold: number;
  /** Meter identifier */
  id: string;
  /** Meter name */
  name: string;
  /** Price per unit in string format for precision */
  price_per_unit: string;
  /**
   * Total price charged for this meter in smallest currency unit (cents)
   * @format int32
   */
  total_price: number;
}

/** New Customer */
export interface NewCustomer {
  /** Email is required for creating a new customer */
  email: string;
  /**
   * Optional full name of the customer. If provided during session creation,
   * it is persisted and becomes immutable for the session. If omitted here,
   * it can be provided later via the confirm API.
   */
  name?: string | null;
  phone_number?: string | null;
}

/** On Demand Subscription Request */
export interface OnDemandSubscriptionReq {
  /**
   * Whether adaptive currency fees should be included in the product_price (true) or added on top (false).
   * This field is ignored if adaptive pricing is not enabled for the business.
   */
  adaptive_currency_fees_inclusive?: boolean | null;
  /** If set as True, does not perform any charge and only authorizes payment method details for future use. */
  mandate_only: boolean;
  /** Optional currency of the product price. If not specified, defaults to the currency of the product. */
  product_currency?: null | Currency;
  /**
   * Optional product description override for billing and line items.
   * If not specified, the stored description of the product will be used.
   */
  product_description?: string | null;
  /**
   * Product price for the initial charge to customer
   * If not specified the stored price of the product will be used
   * Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * @format int32
   */
  product_price?: number | null;
}

/** One Time Price */
export interface OneTimePrice {
  /** The currency in which the payment is made. */
  currency: Currency;
  /**
   * Discount applied to the price, represented as a percentage (0 to 100).
   * @format int64
   */
  discount: number;
  /**
   * Indicates whether the customer can pay any amount they choose.
   * If set to `true`, the [`price`](Self::price) field is the minimum amount.
   */
  pay_what_you_want?: boolean;
  /**
   * The payment amount, in the smallest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   *
   * If [`pay_what_you_want`](Self::pay_what_you_want) is set to `true`, this field represents
   * the **minimum** amount the customer must pay.
   * @format int32
   */
  price: number;
  /**
   * Indicates if purchasing power parity adjustments are applied to the price.
   * Purchasing power parity feature is not available as of now.
   */
  purchasing_power_parity: boolean;
  /**
   * A suggested price for the user to pay. This value is only considered if
   * [`pay_what_you_want`](Self::pay_what_you_want) is `true`. Otherwise, it is ignored.
   * @format int32
   */
  suggested_price?: number | null;
  /** Indicates if the price is tax inclusive. */
  tax_inclusive?: boolean | null;
}

/** One-Time Product Cart Item */
export interface OneTimeProductCartItemReq {
  /**
   * Amount the customer pays if pay_what_you_want is enabled. If disabled then amount will be ignored
   * Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * @format int32
   */
  amount?: number | null;
  product_id: string;
  /**
   * @format int32
   * @min 0
   */
  quantity: number;
}

/** One-Time Product Cart Item Response */
export interface OneTimeProductCartItemResponse {
  product_id: string;
  /**
   * @format int32
   * @min 0
   */
  quantity: number;
}

export interface OutgoingWebhook {
  business_id: string;
  /** The latest data at the time of delivery attempt */
  data: OutgoingWebhookData;
  /**
   * The timestamp of when the event occurred (not necessarily the same of when it was delivered)
   * @format date-time
   */
  timestamp: string;
  /** Event types for Dodo events */
  type: EventType;
}

export type OutgoingWebhookData =
  | (PaymentResponse & {
      payload_type: OutgoingWebhookDataPayloadTypeEnum;
    })
  | (SubscriptionResponse & {
      payload_type: OutgoingWebhookDataPayloadTypeEnum1;
    })
  | (RefundResponse & {
      payload_type: OutgoingWebhookDataPayloadTypeEnum2;
    })
  | (GetDisputeResponse & {
      payload_type: OutgoingWebhookDataPayloadTypeEnum3;
    })
  | (LicenseKeyResponse & {
      payload_type: OutgoingWebhookDataPayloadTypeEnum4;
    });

export interface PartialRefundItem {
  /**
   * The amount to refund. if None the whole item is refunded
   * @format int32
   */
  amount?: number | null;
  /** The id of the item (i.e. `product_id` or `addon_id`) */
  item_id: string;
  /** Specify if tax is inclusive of the refund. Default true. */
  tax_inclusive?: boolean;
}

export interface PatchAddonRequest {
  /** The currency of the Addon */
  currency?: null | Currency;
  /** Description of the Addon, optional and must be at most 1000 characters. */
  description?: string | null;
  /**
   * Addon image id after its uploaded to S3
   * @format uuid
   */
  image_id?: string | null;
  /** Name of the Addon, optional and must be at most 100 characters. */
  name?: string | null;
  /**
   * Amount of the addon
   * @format int32
   */
  price?: number | null;
  /** Tax category of the Addon. */
  tax_category?: null | TaxCategory;
}

export interface PatchBrandRequest {
  /**
   * The UUID you got back from the presigned‐upload call
   * @format uuid
   */
  image_id?: string | null;
  name?: string | null;
  statement_descriptor?: string | null;
  support_email?: string | null;
}

export interface PatchCustomerRequest {
  /** Additional metadata for the customer */
  metadata?: null | Metadata;
  name?: string | null;
  phone_number?: string | null;
}

/** Patch Digital Product Delivery Request */
export interface PatchDigitalProductDeliveryRequest {
  /** External URL to digital product */
  external_url?: string | null;
  /** Uploaded files ids of digital product */
  files?: any[] | null;
  /** Instructions to download and use the digital product */
  instructions?: string | null;
}

/**
 * Request body for patching (updating) a discount.
 *
 * All fields are optional and only update if provided.
 */
export interface PatchDiscountRequest {
  /**
   * If present, update the discount amount:
   * - If `discount_type` is `percentage`, this represents **basis points** (e.g., `540` = `5.4%`).
   * - Otherwise, this represents **USD cents** (e.g., `100` = `$1.00`).
   *
   * Must be at least 1 if provided.
   * @format int32
   */
  amount?: number | null;
  /** If present, update the discount code (uppercase). */
  code?: string | null;
  /** @format date-time */
  expires_at?: string | null;
  name?: string | null;
  /**
   * If present, replaces all restricted product IDs with this new set.
   * To remove all restrictions, send empty array
   */
  restricted_to?: any[] | null;
  /**
   * Number of subscription billing cycles this discount is valid for.
   * If not provided, the discount will be applied indefinitely to
   * all recurring payments related to the subscription.
   * @format int32
   */
  subscription_cycles?: number | null;
  /** If present, update the discount type. */
  type?: null | DiscountType;
  /** @format int32 */
  usage_limit?: number | null;
}

export interface PatchLicenseKeyInstanceRequest {
  name: string;
}

export interface PatchLicenseKeyRequest {
  /**
   * The updated activation limit for the license key.
   * Use `null` to remove the limit, or omit this field to leave it unchanged.
   * @format int32
   */
  activations_limit?: number | null;
  /**
   * Indicates whether the license key should be disabled.
   * A value of `true` disables the key, while `false` enables it. Omit this field to leave it unchanged.
   */
  disabled?: boolean | null;
  /**
   * The updated expiration timestamp for the license key in UTC.
   * Use `null` to remove the expiration date, or omit this field to leave it unchanged.
   * @format date-time
   */
  expires_at?: string | null;
}

export interface PatchProductRequest {
  /** Available Addons for subscription products */
  addons?: any[] | null;
  brand_id?: string | null;
  /** Description of the product, optional and must be at most 1000 characters. */
  description?: string | null;
  /** Choose how you would like you digital product delivered */
  digital_product_delivery?: null | PatchDigitalProductDeliveryRequest;
  /**
   * Product image id after its uploaded to S3
   * @format uuid
   */
  image_id?: string | null;
  /**
   * Message sent to the customer upon license key activation.
   *
   * Only applicable if `license_key_enabled` is `true`. This message contains instructions for
   * activating the license key.
   */
  license_key_activation_message?: string | null;
  /**
   * Limit for the number of activations for the license key.
   *
   * Only applicable if `license_key_enabled` is `true`. Represents the maximum number of times
   * the license key can be activated.
   * @format int32
   */
  license_key_activations_limit?: number | null;
  /**
   * Duration of the license key if enabled.
   *
   * Only applicable if `license_key_enabled` is `true`. Represents the duration in days for which
   * the license key is valid.
   */
  license_key_duration?: null | LicenseKeyDuration;
  /**
   * Whether the product requires a license key.
   *
   * If `true`, additional fields related to license key (duration, activations limit, activation message)
   * become applicable.
   */
  license_key_enabled?: boolean | null;
  /** Additional metadata for the product */
  metadata?: null | Metadata;
  /** Name of the product, optional and must be at most 100 characters. */
  name?: string | null;
  /** Price details of the product. */
  price?: null | Price;
  /** Tax category of the product. */
  tax_category?: null | TaxCategory;
}

export interface PatchSubscriptionRequest {
  billing?: null | BillingAddress;
  /** When set, the subscription will remain active until the end of billing period */
  cancel_at_next_billing_date?: boolean | null;
  customer_name?: string | null;
  disable_on_demand?: null | DisableOnDemandReq;
  metadata?: null | Metadata;
  /** @format date-time */
  next_billing_date?: string | null;
  status?: null | SubscriptionStatus;
  tax_id?: string | null;
}

export interface PatchWebhookRequest {
  /** Description of the webhook */
  description?: string | null;
  /** To Disable the endpoint, set it to true. */
  disabled?: boolean | null;
  /**
   * Filter events to the endpoint.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: any[] | null;
  /** Metadata */
  metadata?: object | null;
  /**
   * Rate limit
   * @format int32
   * @min 0
   */
  rate_limit?: number | null;
  /** Url endpoint */
  url?: string | null;
}

export interface PaymentLineItem {
  /** @format int32 */
  amount: number;
  description?: string | null;
  items_id: string;
  name?: string | null;
  /** @format int32 */
  refundable_amount: number;
  /** @format int32 */
  tax: number;
}

export interface PaymentLineItemsResponse {
  currency: Currency;
  items: PaymentLineItem[];
}

export interface PaymentResponse {
  /** Billing address details for payments */
  billing: BillingAddress;
  /** brand id this payment belongs to */
  brand_id: string;
  /** Identifier of the business associated with the payment */
  business_id: string;
  /** ISO2 country code of the card */
  card_issuing_country?: null | CountryCodeAlpha2;
  /** The last four digits of the card */
  card_last_four?: string | null;
  /** Card network like VISA, MASTERCARD etc. */
  card_network?: string | null;
  /** The type of card DEBIT or CREDIT */
  card_type?: string | null;
  /**
   * If payment is made using a checkout session,
   * this field is set to the id of the session.
   */
  checkout_session_id?: string | null;
  /**
   * Timestamp when the payment was created
   * @format date-time
   */
  created_at: string;
  /** Currency used for the payment */
  currency: Currency;
  /** Details about the customer who made the payment */
  customer: CustomerLimitedDetailsResponse;
  /** brand id this payment belongs to */
  digital_products_delivered: boolean;
  /** The discount id if discount is applied */
  discount_id?: string | null;
  /** List of disputes associated with this payment */
  disputes: DisputeResponse[];
  /** An error code if the payment failed */
  error_code?: string | null;
  /** An error message if the payment failed */
  error_message?: string | null;
  /** Invoice ID for this payment. Uses India-specific invoice ID if available. */
  invoice_id?: string | null;
  /** Additional custom data associated with the payment */
  metadata: Metadata;
  /** Unique identifier for the payment */
  payment_id: string;
  /** Checkout URL */
  payment_link?: string | null;
  /** Payment method used by customer (e.g. "card", "bank_transfer") */
  payment_method?: string | null;
  /** Specific type of payment method (e.g. "visa", "mastercard") */
  payment_method_type?: string | null;
  /** List of products purchased in a one-time payment */
  product_cart?: any[] | null;
  /** List of refunds issued for this payment */
  refunds: RefundListItem[];
  /**
   * The amount that will be credited to your Dodo balance after currency conversion and processing.
   * Especially relevant for adaptive pricing where the customer's payment currency differs from your settlement currency.
   * @format int32
   */
  settlement_amount: number;
  /**
   * The currency in which the settlement_amount will be credited to your Dodo balance.
   * This may differ from the customer's payment currency in adaptive pricing scenarios.
   */
  settlement_currency: Currency;
  /**
   * This represents the portion of settlement_amount that corresponds to taxes collected.
   * Especially relevant for adaptive pricing where the tax component must be tracked separately
   * in your Dodo balance.
   * @format int32
   */
  settlement_tax?: number | null;
  /** Current status of the payment intent */
  status?: null | IntentStatus;
  /** Identifier of the subscription if payment is part of a subscription */
  subscription_id?: string | null;
  /**
   * Amount of tax collected in smallest currency unit (e.g. cents)
   * @format int32
   */
  tax?: number | null;
  /**
   * Total amount charged to the customer including tax, in smallest currency unit (e.g. cents)
   * @format int32
   */
  total_amount: number;
  /**
   * Timestamp when the payment was last updated
   * @format date-time
   */
  updated_at?: string | null;
}

export interface PayoutsResponse {
  /**
   * The total amount of the payout.
   * @format int64
   */
  amount: number;
  /** The unique identifier of the business associated with the payout. */
  business_id: string;
  /**
   * The total value of chargebacks associated with the payout.
   * @deprecated
   * @format int64
   */
  chargebacks: number;
  /**
   * The timestamp when the payout was created, in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the payout, represented as an ISO 4217 currency code. */
  currency: Currency;
  /**
   * The fee charged for processing the payout.
   * @format int64
   */
  fee: number;
  /** The name of the payout recipient or purpose. */
  name?: string | null;
  /** The payment method used for the payout (e.g., bank transfer, card, etc.). */
  payment_method: string;
  /** The URL of the document associated with the payout. */
  payout_document_url?: string | null;
  /** The unique identifier of the payout. */
  payout_id: string;
  /**
   * The total value of refunds associated with the payout.
   * @deprecated
   * @format int64
   */
  refunds: number;
  /** Any additional remarks or notes associated with the payout. */
  remarks?: string | null;
  /** The current status of the payout. */
  status: PayoutStatus;
  /**
   * The tax applied to the payout.
   * @deprecated
   * @format int64
   */
  tax: number;
  /**
   * The timestamp when the payout was last updated, in UTC.
   * @format date-time
   */
  updated_at: string;
}

/** One-time price details. */
export type Price =
  | (OneTimePrice & {
      type: PriceTypeEnum;
    })
  | (RecurringPrice & {
      type: PriceTypeEnum1;
    })
  | (UsageBasedPrice & {
      type: PriceTypeEnum2;
    });

/** Product Item Request */
export interface ProductItemReq {
  /** only valid if product is a subscription */
  addons?: any[] | null;
  /**
   * Amount the customer pays if pay_what_you_want is enabled. If disabled then amount will be ignored
   * Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * Only applicable for one time payments
   *
   * If amount is not set for pay_what_you_want product,
   * customer is allowed to select the amount.
   * @format int32
   */
  amount?: number | null;
  /** unique id of the product */
  product_id: string;
  /**
   * @format int32
   * @min 0
   */
  quantity: number;
}

/** Recurring Price */
export interface RecurringPrice {
  /** The currency in which the payment is made. */
  currency: Currency;
  /**
   * Discount applied to the price, represented as a percentage (0 to 100).
   * @format int64
   */
  discount: number;
  /**
   * Number of units for the payment frequency.
   * For example, a value of `1` with a `payment_frequency_interval` of `month` represents monthly payments.
   * @format int32
   */
  payment_frequency_count: number;
  /** The time interval for the payment frequency (e.g., day, month, year). */
  payment_frequency_interval: TimeInterval;
  /**
   * The payment amount. Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * @format int32
   */
  price: number;
  /**
   * Indicates if purchasing power parity adjustments are applied to the price.
   * Purchasing power parity feature is not available as of now
   */
  purchasing_power_parity: boolean;
  /**
   * Number of units for the subscription period.
   * For example, a value of `12` with a `subscription_period_interval` of `month` represents a one-year subscription.
   * @format int32
   */
  subscription_period_count: number;
  /** The time interval for the subscription period (e.g., day, month, year). */
  subscription_period_interval: TimeInterval;
  /** Indicates if the price is tax inclusive */
  tax_inclusive?: boolean | null;
  /**
   * Number of days for the trial period. A value of `0` indicates no trial period.
   * @format int32
   */
  trial_period_days?: number;
}

export interface RefundListItem {
  /**
   * The refunded amount.
   * @format int32
   */
  amount?: number | null;
  /** The unique identifier of the business issuing the refund. */
  business_id: string;
  /**
   * The timestamp of when the refund was created in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the refund, represented as an ISO 4217 currency code. */
  currency?: null | Currency;
  /** If true the refund is a partial refund */
  is_partial: boolean;
  /** The unique identifier of the payment associated with the refund. */
  payment_id: string;
  /** The reason provided for the refund, if any. Optional. */
  reason?: string | null;
  /** The unique identifier of the refund. */
  refund_id: string;
  /** The current status of the refund. */
  status: RefundStatus;
}

export interface RefundResponse {
  /**
   * The refunded amount.
   * @format int32
   */
  amount?: number | null;
  /** The unique identifier of the business issuing the refund. */
  business_id: string;
  /**
   * The timestamp of when the refund was created in UTC.
   * @format date-time
   */
  created_at: string;
  /** The currency of the refund, represented as an ISO 4217 currency code. */
  currency?: null | Currency;
  /** Details about the customer for this refund (from the associated payment) */
  customer: CustomerLimitedDetailsResponse;
  /** If true the refund is a partial refund */
  is_partial: boolean;
  /** Additional metadata stored with the refund. */
  metadata: Metadata;
  /** The unique identifier of the payment associated with the refund. */
  payment_id: string;
  /** The reason provided for the refund, if any. Optional. */
  reason?: string | null;
  /** The unique identifier of the refund. */
  refund_id: string;
  /** The current status of the refund. */
  status: RefundStatus;
}

export interface ShortLinkItem {
  /**
   * When the short url was created
   * @format date-time
   */
  created_at: string;
  /** Full URL the short url redirects to */
  full_url: string;
  /** Product ID associated with the short link */
  product_id: string;
  /** Short URL */
  short_url: string;
}

export interface ShortLinkResponse {
  /** Full URL. */
  full_url: string;
  /** Short URL. */
  short_url: string;
}

/** Subscription Data */
export interface SubscriptionData {
  on_demand?: null | OnDemandSubscriptionReq;
  /**
   * Optional trial period in days If specified, this value overrides the trial period set in the product's price Must be between 0 and 10000 days
   * @format int32
   */
  trial_period_days?: number | null;
}

/** Response struct representing subscription details */
export interface SubscriptionListResponseItem {
  /** Billing address details for payments */
  billing: BillingAddress;
  /** Indicates if the subscription will cancel at the next billing date */
  cancel_at_next_billing_date: boolean;
  /**
   * Cancelled timestamp if the subscription is cancelled
   * @format date-time
   */
  cancelled_at?: string | null;
  /**
   * Timestamp when the subscription was created
   * @format date-time
   */
  created_at: string;
  /** Currency used for the subscription payments */
  currency: Currency;
  /** Customer details associated with the subscription */
  customer: CustomerLimitedDetailsResponse;
  /**
   * Number of remaining discount cycles if discount is applied
   * @format int32
   */
  discount_cycles_remaining?: number | null;
  /** The discount id if discount is applied */
  discount_id?: string | null;
  /** Additional custom data associated with the subscription */
  metadata: Metadata;
  /**
   * Timestamp of the next scheduled billing. Indicates the end of current billing period
   * @format date-time
   */
  next_billing_date: string;
  /** Wether the subscription is on-demand or not */
  on_demand: boolean;
  /**
   * Number of payment frequency intervals
   * @format int32
   */
  payment_frequency_count: number;
  /** Time interval for payment frequency (e.g. month, year) */
  payment_frequency_interval: TimeInterval;
  /** Saved payment method id used for recurring charges */
  payment_method_id?: string | null;
  /**
   * Timestamp of the last payment. Indicates the start of current billing period
   * @format date-time
   */
  previous_billing_date: string;
  /** Identifier of the product associated with this subscription */
  product_id: string;
  /**
   * Number of units/items included in the subscription
   * @format int32
   */
  quantity: number;
  /**
   * Amount charged before tax for each recurring payment in smallest currency unit (e.g. cents)
   * @format int32
   */
  recurring_pre_tax_amount: number;
  /** Current status of the subscription */
  status: SubscriptionStatus;
  /** Unique identifier for the subscription */
  subscription_id: string;
  /**
   * Number of subscription period intervals
   * @format int32
   */
  subscription_period_count: number;
  /** Time interval for the subscription period (e.g. month, year) */
  subscription_period_interval: TimeInterval;
  /** Tax identifier provided for this subscription (if applicable) */
  tax_id?: string | null;
  /** Indicates if the recurring_pre_tax_amount is tax inclusive */
  tax_inclusive: boolean;
  /**
   * Number of days in the trial period (0 if no trial)
   * @format int32
   */
  trial_period_days: number;
}

/** Response struct representing subscription details */
export interface SubscriptionResponse {
  /** Addons associated with this subscription */
  addons: AddonCartResponseItem[];
  /** Billing address details for payments */
  billing: BillingAddress;
  /** Indicates if the subscription will cancel at the next billing date */
  cancel_at_next_billing_date: boolean;
  /**
   * Cancelled timestamp if the subscription is cancelled
   * @format date-time
   */
  cancelled_at?: string | null;
  /**
   * Timestamp when the subscription was created
   * @format date-time
   */
  created_at: string;
  /** Currency used for the subscription payments */
  currency: Currency;
  /** Customer details associated with the subscription */
  customer: CustomerLimitedDetailsResponse;
  /**
   * Number of remaining discount cycles if discount is applied
   * @format int32
   */
  discount_cycles_remaining?: number | null;
  /** The discount id if discount is applied */
  discount_id?: string | null;
  /**
   * Timestamp when the subscription will expire
   * @format date-time
   */
  expires_at?: string | null;
  /** Additional custom data associated with the subscription */
  metadata: Metadata;
  /** Meters associated with this subscription (for usage-based billing) */
  meters: MeterCartResponseItem[];
  /**
   * Timestamp of the next scheduled billing. Indicates the end of current billing period
   * @format date-time
   */
  next_billing_date: string;
  /** Wether the subscription is on-demand or not */
  on_demand: boolean;
  /**
   * Number of payment frequency intervals
   * @format int32
   */
  payment_frequency_count: number;
  /** Time interval for payment frequency (e.g. month, year) */
  payment_frequency_interval: TimeInterval;
  /** Saved payment method id used for recurring charges */
  payment_method_id?: string | null;
  /**
   * Timestamp of the last payment. Indicates the start of current billing period
   * @format date-time
   */
  previous_billing_date: string;
  /** Identifier of the product associated with this subscription */
  product_id: string;
  /**
   * Number of units/items included in the subscription
   * @format int32
   */
  quantity: number;
  /**
   * Amount charged before tax for each recurring payment in smallest currency unit (e.g. cents)
   * @format int32
   */
  recurring_pre_tax_amount: number;
  /** Current status of the subscription */
  status: SubscriptionStatus;
  /** Unique identifier for the subscription */
  subscription_id: string;
  /**
   * Number of subscription period intervals
   * @format int32
   */
  subscription_period_count: number;
  /** Time interval for the subscription period (e.g. month, year) */
  subscription_period_interval: TimeInterval;
  /** Tax identifier provided for this subscription (if applicable) */
  tax_id?: string | null;
  /** Indicates if the recurring_pre_tax_amount is tax inclusive */
  tax_inclusive: boolean;
  /**
   * Number of days in the trial period (0 if no trial)
   * @format int32
   */
  trial_period_days: number;
}

export interface UpdateAddonImageResponse {
  /** @format uuid */
  image_id: string;
  url: string;
}

export interface UpdateBrandImageResponse {
  /**
   * UUID that will be used as the image identifier/key suffix
   * @format uuid
   */
  image_id: string;
  /** Presigned URL to upload the image */
  url: string;
}

export type UpdatePaymentMethodReq =
  | {
      return_url?: string | null;
      type: UpdatePaymentMethodReqTypeEnum;
    }
  | {
      payment_method_id: string;
      type: UpdatePaymentMethodReqTypeEnum1;
    };

export interface UpdatePaymentMethodResponse {
  client_secret?: string | null;
  /** @format date-time */
  expires_on?: string | null;
  payment_id?: string | null;
  payment_link?: string | null;
}

export interface UpdateProductImageResponse {
  /** @format uuid */
  image_id?: string | null;
  url: string;
}

export interface UpdateSubscriptionPlanReq {
  /**
   * Addons for the new plan.
   * Note : Leaving this empty would remove any existing addons
   */
  addons?: any[] | null;
  /** Unique identifier of the product to subscribe to */
  product_id: string;
  /** Proration Billing Mode */
  proration_billing_mode: ProrationBillingMode;
  /**
   * Number of units to subscribe for. Must be at least 1.
   * @format int32
   * @min 0
   */
  quantity: number;
}

export interface UploadProductFile {
  file_name: string;
}

export interface UploadProductFileResponse {
  /** @format uuid */
  file_id: string;
  url: string;
}

/** Usage Based Price */
export interface UsageBasedPrice {
  /** The currency in which the payment is made. */
  currency: Currency;
  /**
   * Discount applied to the price, represented as a percentage (0 to 100).
   * @format int64
   */
  discount: number;
  /**
   * The fixed payment amount. Represented in the lowest denomination of the currency (e.g., cents for USD).
   * For example, to charge $1.00, pass `100`.
   * @format int32
   */
  fixed_price: number;
  meters?: any[] | null;
  /**
   * Number of units for the payment frequency.
   * For example, a value of `1` with a `payment_frequency_interval` of `month` represents monthly payments.
   * @format int32
   */
  payment_frequency_count: number;
  /** The time interval for the payment frequency (e.g., day, month, year). */
  payment_frequency_interval: TimeInterval;
  /**
   * Indicates if purchasing power parity adjustments are applied to the price.
   * Purchasing power parity feature is not available as of now
   */
  purchasing_power_parity: boolean;
  /**
   * Number of units for the subscription period.
   * For example, a value of `12` with a `subscription_period_interval` of `month` represents a one-year subscription.
   * @format int32
   */
  subscription_period_count: number;
  /** The time interval for the subscription period (e.g., day, month, year). */
  subscription_period_interval: TimeInterval;
  /** Indicates if the price is tax inclusive */
  tax_inclusive?: boolean | null;
}

export interface UsageHistoryItem {
  /**
   * End date of the billing period
   * @format date-time
   */
  end_date: string;
  /** List of meters and their usage for this billing period */
  meters: MeterUsageItem[];
  /**
   * Start date of the billing period
   * @format date-time
   */
  start_date: string;
}

export interface ValidateLicenseKeyRequest {
  /** @example "2b1f8e2d-c41e-4e8f-b2d3-d9fd61c38f43" */
  license_key: string;
  /** @example "lki_123" */
  license_key_instance_id?: string | null;
}

export interface ValidateLicenseKeyResponse {
  /** @example true */
  valid: boolean;
}

/** Webhook Details */
export interface WebhookDetails {
  /** Created at timestamp */
  created_at: string;
  /** An example webhook name. */
  description: string;
  /**
   * Status of the webhook.
   *
   * If true, events are not sent
   */
  disabled?: boolean | null;
  /**
   * Filter events to the webhook.
   *
   * Webhook event will only be sent for events in the list.
   */
  filter_types?: any[] | null;
  /** The webhook's ID. */
  id: string;
  /** Metadata of the webhook */
  metadata: Record<string, string>;
  /**
   * Configured rate limit
   * @format int32
   * @min 0
   */
  rate_limit?: number | null;
  /** Updated at timestamp */
  updated_at: string;
  /** Url endpoint of the webhook */
  url: string;
}

/** Webhook Headers Request */
export interface WebhookHeadersReq {
  /** Object of header-value pair to update or add */
  headers: Record<string, string>;
}

export enum LineItemTypeEnum {
  Subscription = "subscription",
}

export enum LineItemTypeEnum1 {
  Addon = "addon",
}

export enum LineItemTypeEnum2 {
  Meter = "meter",
}

export enum OutgoingWebhookDataPayloadTypeEnum {
  Payment = "Payment",
}

export enum OutgoingWebhookDataPayloadTypeEnum1 {
  Subscription = "Subscription",
}

export enum OutgoingWebhookDataPayloadTypeEnum2 {
  Refund = "Refund",
}

export enum OutgoingWebhookDataPayloadTypeEnum3 {
  Dispute = "Dispute",
}

export enum OutgoingWebhookDataPayloadTypeEnum4 {
  LicenseKey = "LicenseKey",
}

export enum PriceTypeEnum {
  OneTimePrice = "one_time_price",
}

export enum PriceTypeEnum1 {
  RecurringPrice = "recurring_price",
}

export enum PriceTypeEnum2 {
  UsageBasedPrice = "usage_based_price",
}

export enum UpdatePaymentMethodReqTypeEnum {
  New = "new",
}

export enum UpdatePaymentMethodReqTypeEnum1 {
  Existing = "existing",
}

export interface ListAddonsParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
}

export interface GetAddonHandlerParams {
  /** Addon Id */
  id: string;
}

export interface PatchAddonParams {
  /** Addon Id */
  id: string;
}

export interface UpdateAddonImageParams {
  /** Addon Id */
  id: string;
}

export interface GetBrandHandlerParams {
  /** Brand Id */
  id: string;
}

export interface PatchBrandHandlerParams {
  /** Brand Id */
  id: string;
}

export interface UpdateBrandImageParams {
  /** Brand Id */
  id: string;
}

export interface GetCheckoutSessionsStatusParams {
  id: string;
}

export interface ListCustomersParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by customer email */
  email?: string;
}

export interface GetCustomerHandlerParams {
  /** Customer Id */
  customerId: string;
}

export interface PatchCustomerParams {
  /** Customer Id */
  customerId: string;
}

export interface CreateCustomerPortalSessionParams {
  /** If true, will send link to user. */
  send_email?: boolean;
  /** Customer Id */
  customerId: string;
}

export interface GetCustomerPaymentMethodsParams {
  /** Customer Id */
  customerId: string;
}

export interface GetCustomerWalletsParams {
  /** Customer ID */
  customerId: string;
}

export interface GetCustomerWalletTransactionsParams {
  /**
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Optional currency filter */
  currency?: Currency;
  /** Customer ID */
  customerId: string;
}

export interface CreateCustomerLedgerEntryParams {
  /** Customer ID */
  customerId: string;
}

export interface ListDiscountsHandlerParams {
  /**
   * Page size (default = 10, max = 100).
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number (default = 0).
   * @format int32
   * @min 0
   */
  page_number?: number;
}

export interface GetDiscountHandlerParams {
  /** Discount Id */
  discountId: string;
}

export interface DeleteDiscountHandlerParams {
  /** Discount Id */
  discountId: string;
}

export interface PatchDiscountHandlerParams {
  /** Discount Id */
  discountId: string;
}

export interface ListDisputesParams {
  /**
   * Get events after this created time
   * @format date-time
   */
  created_at_gte?: string;
  /**
   * Get events created before this time
   * @format date-time
   */
  created_at_lte?: string;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by dispute status */
  dispute_status?: DisputeStatusEnum;
  /** Filter by dispute stage */
  dispute_stage?: DisputeStageEnum;
  /** Filter by customer_id */
  customer_id?: string;
}

/** Filter by dispute status */
export enum DisputeStatusEnum {
  DisputeOpened = "dispute_opened",
  DisputeExpired = "dispute_expired",
  DisputeAccepted = "dispute_accepted",
  DisputeCancelled = "dispute_cancelled",
  DisputeChallenged = "dispute_challenged",
  DisputeWon = "dispute_won",
  DisputeLost = "dispute_lost",
}

/** Filter by dispute stage */
export enum DisputeStageEnum {
  PreDispute = "pre_dispute",
  Dispute = "dispute",
  PreArbitration = "pre_arbitration",
}

/** Filter by dispute status */
export enum ListDisputesParams1DisputeStatusEnum {
  DisputeOpened = "dispute_opened",
  DisputeExpired = "dispute_expired",
  DisputeAccepted = "dispute_accepted",
  DisputeCancelled = "dispute_cancelled",
  DisputeChallenged = "dispute_challenged",
  DisputeWon = "dispute_won",
  DisputeLost = "dispute_lost",
}

/** Filter by dispute stage */
export enum ListDisputesParams1DisputeStageEnum {
  PreDispute = "pre_dispute",
  Dispute = "dispute",
  PreArbitration = "pre_arbitration",
}

export interface GetDisputeHandlerParams {
  /** Dispute Id */
  disputeId: string;
}

export interface GetEventsParams {
  /** Filter events by customer ID */
  customer_id?: string;
  /** Filter events by event name. If both event_name and meter_id are provided, they must match the meter's configured event_name */
  event_name?: string;
  /** Filter events by meter ID. When provided, only events that match the meter's event_name and filter criteria will be returned */
  meter_id?: string;
  /**
   * Number of events to return per page (default: 10)
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number (0-based, default: 0)
   * @format int32
   * @min 0
   */
  page_number?: number;
  /**
   * Filter events created after this timestamp
   * @format date-time
   */
  start?: string;
  /**
   * Filter events created before this timestamp
   * @format date-time
   */
  end?: string;
}

export interface GetEventByIdParams {
  /** Unique event identifier (case-sensitive, must match the ID used during ingestion) */
  eventId: string;
}

export interface GetPaymentInvoiceNoAuthParams {
  paymentId: string;
}

export interface GetPayoutInvoiceNoAuthParams {
  payoutId: string;
}

export interface GetRefundInvoiceNoAuthParams {
  refundId: string;
}

export interface ListLicenseKeyInstancesParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /** Filter by license key ID */
  license_key_id?: string | null;
}

export interface GetLicenseKeyInstanceParams {
  /**
   * License key instance ID
   * @example "lki_123"
   */
  id: string;
}

export interface UpdateLicenseKeyInstanceParams {
  /**
   * License key instance ID
   * @example "lki_123"
   */
  id: string;
}

export interface ListLicenseKeysHandlerParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by customer ID */
  customer_id?: string;
  /** Filter by license key status */
  status?: StatusEnum;
  /** Filter by product ID */
  product_id?: string;
}

/** Filter by license key status */
export enum StatusEnum {
  Active = "active",
  Expired = "expired",
  Disabled = "disabled",
}

/** Filter by license key status */
export enum ListLicenseKeysHandlerParams1StatusEnum {
  Active = "active",
  Expired = "expired",
  Disabled = "disabled",
}

export interface GetLicenseKeyHandlerParams {
  /**
   * License key ID
   * @example "lic_123"
   */
  id: string;
}

export interface UpdateLicenseKeyParams {
  /**
   * License key ID
   * @example "lic_123"
   */
  id: string;
}

export interface ListMetersHandlerParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** List archived meters */
  archived?: boolean;
}

export interface GetMeterHandlerParams {
  /** Meter ID */
  id: string;
}

export interface DeleteMeterParams {
  /** Meter ID */
  id: string;
}

export interface UnarchiveMeterParams {
  /** Meter ID */
  id: string;
}

export interface ListPaymentsHandlerParams {
  /**
   * Get events after this created time
   * @format date-time
   */
  created_at_gte?: string;
  /**
   * Get events created before this time
   * @format date-time
   */
  created_at_lte?: string;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by customer id */
  customer_id?: string;
  /** Filter by subscription id */
  subscription_id?: string;
  /** Filter by status */
  status?: StatusEnum1;
  /** filter by Brand id */
  brand_id?: string;
}

/** Filter by status */
export enum StatusEnum1 {
  Succeeded = "succeeded",
  Failed = "failed",
  Cancelled = "cancelled",
  Processing = "processing",
  RequiresCustomerAction = "requires_customer_action",
  RequiresMerchantAction = "requires_merchant_action",
  RequiresPaymentMethod = "requires_payment_method",
  RequiresConfirmation = "requires_confirmation",
  RequiresCapture = "requires_capture",
  PartiallyCaptured = "partially_captured",
  PartiallyCapturedAndCapturable = "partially_captured_and_capturable",
}

/** Filter by status */
export enum ListPaymentsHandlerParams1StatusEnum {
  Succeeded = "succeeded",
  Failed = "failed",
  Cancelled = "cancelled",
  Processing = "processing",
  RequiresCustomerAction = "requires_customer_action",
  RequiresMerchantAction = "requires_merchant_action",
  RequiresPaymentMethod = "requires_payment_method",
  RequiresConfirmation = "requires_confirmation",
  RequiresCapture = "requires_capture",
  PartiallyCaptured = "partially_captured",
  PartiallyCapturedAndCapturable = "partially_captured_and_capturable",
}

export interface GetPaymentHandlerParams {
  /** Payment Id */
  paymentId: string;
}

export interface GetPaymentLineItemsHandlerParams {
  /** Payment Id */
  paymentId: string;
}

export interface ListPayoutsParams {
  /**
   * Get payouts created after this time (inclusive)
   * @format date-time
   */
  created_at_gte?: string;
  /**
   * Get payouts created before this time (inclusive)
   * @format date-time
   */
  created_at_lte?: string;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
}

export interface ListProductsHandlerParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** List archived products */
  archived?: boolean;
  /**
   * Filter products by pricing type:
   * - `true`: Show only recurring pricing products (e.g. subscriptions)
   * - `false`: Show only one-time price products
   * - `null` or absent: Show both types of products
   */
  recurring?: boolean;
  /** filter by Brand id */
  brand_id?: string;
}

export interface ListAllShortLinksHandlerParams {
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by product ID */
  product_id?: string;
}

export interface GetProductHandlerParams {
  /** Product Id */
  id: string;
}

export interface DeleteProductParams {
  id: string;
}

export interface PatchProductParams {
  id: string;
}

export interface UploadProductFileParams {
  /** Product Id */
  id: string;
}

export interface UpdateProductImageParams {
  force_update?: boolean;
  /** Product Id */
  id: string;
}

export interface CreateShortLinkHandlerParams {
  /** Product Id */
  id: string;
}

export interface UndeleteProductParams {
  id: string;
}

export interface ListRefundsParams {
  /**
   * Get events after this created time
   * @format date-time
   */
  created_at_gte?: string;
  /**
   * Get events created before this time
   * @format date-time
   */
  created_at_lte?: string;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by status */
  status?: StatusEnum2;
  /** Filter by customer_id */
  customer_id?: string;
}

/** Filter by status */
export enum StatusEnum2 {
  Succeeded = "succeeded",
  Failed = "failed",
  Pending = "pending",
  Review = "review",
}

/** Filter by status */
export enum ListRefundsParams1StatusEnum {
  Succeeded = "succeeded",
  Failed = "failed",
  Pending = "pending",
  Review = "review",
}

export interface GetRefundHandlerParams {
  /** Refund Id */
  refundId: string;
}

export interface ListSubscriptionsHandlerParams {
  /**
   * Get events after this created time
   * @format date-time
   */
  created_at_gte?: string;
  /**
   * Get events created before this time
   * @format date-time
   */
  created_at_lte?: string;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number;
  /** Filter by customer id */
  customer_id?: string;
  /** Filter by status */
  status?: StatusEnum3;
  /** filter by Brand id */
  brand_id?: string;
}

/** Filter by status */
export enum StatusEnum3 {
  Pending = "pending",
  Active = "active",
  OnHold = "on_hold",
  Cancelled = "cancelled",
  Failed = "failed",
  Expired = "expired",
}

/** Filter by status */
export enum ListSubscriptionsHandlerParams1StatusEnum {
  Pending = "pending",
  Active = "active",
  OnHold = "on_hold",
  Cancelled = "cancelled",
  Failed = "failed",
  Expired = "expired",
}

export interface GetSubscriptionHandlerParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface PatchSubscriptionHandlerParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface UpdateSubscriptionPlanHandlerParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface ChangePlanPreviewHandlerParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface CreateSubscriptionChargeParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface UpdateParams {
  /** Subscription Id */
  subscriptionId: string;
}

export interface ListUsageHistoryHandlerParams {
  /**
   * Filter by start date (inclusive)
   * @format date-time
   */
  start_date?: string | null;
  /**
   * Filter by end date (inclusive)
   * @format date-time
   */
  end_date?: string | null;
  /** Filter by specific meter ID */
  meter_id?: string | null;
  /**
   * Page size (default: 10, max: 100)
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  /**
   * Page number (default: 0)
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /** Unique subscription identifier */
  subscriptionId: string;
}

export interface ListWebhooksParams {
  /**
   * Limit the number of returned items
   * @format int32
   */
  limit?: number | null;
  /** The iterator returned from a prior invocation */
  iterator?: string | null;
}

export interface GetWebhookParams {
  webhookId: string;
}

export interface DeleteWebhookParams {
  webhookId: string;
}

export interface PatchWebhookParams {
  webhookId: string;
}

export interface GetWebhookHeadersParams {
  webhookId: string;
}

export interface PatchWebhookHeadersParams {
  webhookId: string;
}

export interface GetWebhookSecretParams {
  webhookId: string;
}

export namespace Addons {
  /**
   * No description
   * @tags Addons
   * @name ListAddons
   * @request GET:/addons
   * @secure
   * @response `200` `AddonsListResponse` List all addons
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListAddons {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AddonsListResponse;
  }

  /**
   * No description
   * @tags Addons
   * @name CreateAddon
   * @request POST:/addons
   * @secure
   * @response `200` `AddonResponse` Create a new addon
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateAddon {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAddonRequest;
    export type RequestHeaders = {};
    export type ResponseBody = AddonResponse;
  }

  /**
   * No description
   * @tags Addons
   * @name GetAddonHandler
   * @request GET:/addons/{id}
   * @secure
   * @response `200` `AddonResponse` Retrieve a specific addon
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetAddonHandler {
    export type RequestParams = {
      /** Addon Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AddonResponse;
  }

  /**
   * No description
   * @tags Addons
   * @name PatchAddon
   * @request PATCH:/addons/{id}
   * @secure
   * @response `200` `AddonResponse` Patch update an addon
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace PatchAddon {
    export type RequestParams = {
      /** Addon Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchAddonRequest;
    export type RequestHeaders = {};
    export type ResponseBody = AddonResponse;
  }

  /**
   * No description
   * @tags Addons
   * @name UpdateAddonImage
   * @request PUT:/addons/{id}/images
   * @secure
   * @response `200` `UpdateAddonImageResponse` Generate presigned upload URL for addon image
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace UpdateAddonImage {
    export type RequestParams = {
      /** Addon Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UpdateAddonImageResponse;
  }
}

export namespace Brands {
  /**
   * No description
   * @tags Brands
   * @name ListBrandsHandler
   * @request GET:/brands
   * @secure
   * @response `200` `ListBrandsResponse` List all brands
   */
  export namespace ListBrandsHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListBrandsResponse;
  }

  /**
   * No description
   * @tags Brands
   * @name CreateBrandHandler
   * @request POST:/brands
   * @secure
   * @response `200` `BrandResponse` Created Brand
   */
  export namespace CreateBrandHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateBrandRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BrandResponse;
  }

  /**
   * No description
   * @tags Brands
   * @name GetBrandHandler
   * @summary Thin handler just calls `get_brand` and wraps in `Json(...)`
   * @request GET:/brands/{id}
   * @secure
   * @response `200` `BrandResponse` Get a single brand
   * @response `404` `void` Brand not found
   */
  export namespace GetBrandHandler {
    export type RequestParams = {
      /** Brand Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BrandResponse;
  }

  /**
   * No description
   * @tags Brands
   * @name PatchBrandHandler
   * @request PATCH:/brands/{id}
   * @secure
   * @response `200` `BrandResponse` Updated Brand
   * @response `403` `void` Primary brand cannot be updated via this API endpoint
   * @response `404` `void` Brand not found
   */
  export namespace PatchBrandHandler {
    export type RequestParams = {
      /** Brand Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBrandRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BrandResponse;
  }

  /**
   * No description
   * @tags Brands
   * @name UpdateBrandImage
   * @request PUT:/brands/{id}/images
   * @secure
   * @response `200` `UpdateBrandImageResponse` Generate presigned upload URL for brand image
   */
  export namespace UpdateBrandImage {
    export type RequestParams = {
      /** Brand Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UpdateBrandImageResponse;
  }
}

export namespace Checkout {
  /**
   * No description
   * @tags Checkout
   * @name GetSupportedCountriesProxy
   * @request GET:/checkout/supported_countries
   * @response `200` `(CountryCodeAlpha2)[]` Currently Supported Countries
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetSupportedCountriesProxy {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CountryCodeAlpha2[];
  }
}

export namespace Checkouts {
  /**
   * No description
   * @tags Checkout Sessions
   * @name CreateSession
   * @request POST:/checkouts
   * @secure
   * @response `200` `CreateSessionResponse` Checkout session successfully created
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateSession {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCheckoutSessionRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreateSessionResponse;
  }

  /**
   * No description
   * @tags Checkout Sessions
   * @name GetCheckoutSessionsStatus
   * @request GET:/checkouts/{id}
   * @secure
   * @response `200` `GetCheckoutSessionsStatus` Checkout session successfully fetched
   * @response `404` `void` Not found
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetCheckoutSessionsStatus {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetCheckoutSessionsStatus;
  }
}

export namespace Customers {
  /**
   * No description
   * @tags Customers
   * @name ListCustomers
   * @request GET:/customers
   * @secure
   * @response `200` `GetCustomersListResponse` Customers List
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListCustomers {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by customer email */
      email?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetCustomersListResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name CreateCustomer
   * @request POST:/customers
   * @secure
   * @response `200` `CustomerResponse`
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateCustomer {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateCustomerRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name GetCustomerHandler
   * @request GET:/customers/{customer_id}
   * @secure
   * @response `200` `CustomerResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetCustomerHandler {
    export type RequestParams = {
      /** Customer Id */
      customerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name PatchCustomer
   * @request PATCH:/customers/{customer_id}
   * @secure
   * @response `200` `CustomerResponse`
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace PatchCustomer {
    export type RequestParams = {
      /** Customer Id */
      customerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchCustomerRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name CreateCustomerPortalSession
   * @request POST:/customers/{customer_id}/customer-portal/session
   * @secure
   * @response `200` `CreateCustomerPortalSessionResponse` Successfully send email to customer (if they exist)
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateCustomerPortalSession {
    export type RequestParams = {
      /** Customer Id */
      customerId: string;
    };
    export type RequestQuery = {
      /** If true, will send link to user. */
      send_email?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CreateCustomerPortalSessionResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name GetCustomerPaymentMethods
   * @request GET:/customers/{customer_id}/payment-methods
   * @secure
   * @response `200` `ListCustomerPaymentMethodsResponse`
   */
  export namespace GetCustomerPaymentMethods {
    export type RequestParams = {
      /** Customer Id */
      customerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListCustomerPaymentMethodsResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name GetCustomerWallets
   * @request GET:/customers/{customer_id}/wallets
   * @secure
   * @response `200` `CustomerWalletsResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetCustomerWallets {
    export type RequestParams = {
      /** Customer ID */
      customerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerWalletsResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name GetCustomerWalletTransactions
   * @request GET:/customers/{customer_id}/wallets/ledger-entries
   * @secure
   * @response `200` `CustomerWalletTransactionsResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetCustomerWalletTransactions {
    export type RequestParams = {
      /** Customer ID */
      customerId: string;
    };
    export type RequestQuery = {
      /**
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Optional currency filter */
      currency?: Currency;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerWalletTransactionsResponse;
  }

  /**
   * No description
   * @tags Customers
   * @name CreateCustomerLedgerEntry
   * @request POST:/customers/{customer_id}/wallets/ledger-entries
   * @secure
   * @response `200` `CustomerWalletResponse`
   * @response `400` `void` Insufficient balance for debit
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateCustomerLedgerEntry {
    export type RequestParams = {
      /** Customer ID */
      customerId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CustomerLedgerEntryRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CustomerWalletResponse;
  }
}

export namespace Discounts {
  /**
   * No description
   * @tags Discounts
   * @name ListDiscountsHandler
   * @summary GET /discounts
   * @request GET:/discounts
   * @secure
   * @response `200` `GetDiscountsListResponse` List of active Discounts
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListDiscountsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size (default = 10, max = 100).
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number (default = 0).
       * @format int32
       * @min 0
       */
      page_number?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetDiscountsListResponse;
  }

  /**
 * No description
 * @tags Discounts
 * @name CreateDiscountHandler
 * @summary POST /discounts
If `code` is omitted or empty, a random 16-char uppercase code is generated.
 * @request POST:/discounts
 * @secure
 * @response `200` `DiscountResponse` Created discount
 * @response `422` `void` Invalid Request Object or Parameters
 * @response `500` `void` Something went wrong :(
*/
  export namespace CreateDiscountHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateDiscountRequest;
    export type RequestHeaders = {};
    export type ResponseBody = DiscountResponse;
  }

  /**
   * No description
   * @tags Discounts
   * @name GetDiscountHandler
   * @summary GET /discounts/{discount_id}
   * @request GET:/discounts/{discount_id}
   * @secure
   * @response `200` `DiscountResponse` Fetched discount by ID
   * @response `404` `void` Not found / or soft-deleted
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetDiscountHandler {
    export type RequestParams = {
      /** Discount Id */
      discountId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = DiscountResponse;
  }

  /**
   * No description
   * @tags Discounts
   * @name DeleteDiscountHandler
   * @summary DELETE /discounts/{discount_id}
   * @request DELETE:/discounts/{discount_id}
   * @secure
   * @response `204` `void` Soft-deleted discount (no content)
   * @response `404` `void` Discount not found or already deleted
   * @response `500` `void` Something went wrong :(
   */
  export namespace DeleteDiscountHandler {
    export type RequestParams = {
      /** Discount Id */
      discountId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Discounts
   * @name PatchDiscountHandler
   * @summary PATCH /discounts/{discount_id}
   * @request PATCH:/discounts/{discount_id}
   * @secure
   * @response `200` `DiscountResponse` Updated discount
   * @response `404` `void` Discount not found or soft-deleted
   * @response `500` `void` Something went wrong :(
   */
  export namespace PatchDiscountHandler {
    export type RequestParams = {
      /** Discount Id */
      discountId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchDiscountRequest;
    export type RequestHeaders = {};
    export type ResponseBody = DiscountResponse;
  }
}

export namespace Disputes {
  /**
   * No description
   * @tags Disputes
   * @name ListDisputes
   * @request GET:/disputes
   * @secure
   * @response `200` `GetDisputesListResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListDisputes {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Get events after this created time
       * @format date-time
       */
      created_at_gte?: string;
      /**
       * Get events created before this time
       * @format date-time
       */
      created_at_lte?: string;
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by dispute status */
      dispute_status?: ListDisputesParams1DisputeStatusEnum;
      /** Filter by dispute stage */
      dispute_stage?: ListDisputesParams1DisputeStageEnum;
      /** Filter by customer_id */
      customer_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetDisputesListResponse;
  }

  /**
   * No description
   * @tags Disputes
   * @name GetDisputeHandler
   * @request GET:/disputes/{dispute_id}
   * @secure
   * @response `200` `GetDisputeResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetDisputeHandler {
    export type RequestParams = {
      /** Dispute Id */
      disputeId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetDisputeResponse;
  }
}

export namespace Events {
  /**
   * @description Fetch events from your account with powerful filtering capabilities. This endpoint is ideal for: - Debugging event ingestion issues - Analyzing customer usage patterns - Building custom analytics dashboards - Auditing billing-related events ## Filtering Options: - **Customer filtering**: Filter by specific customer ID - **Event name filtering**: Filter by event type/name - **Meter-based filtering**: Use a meter ID to apply the meter's event name and filter criteria automatically - **Time range filtering**: Filter events within a specific date range - **Pagination**: Navigate through large result sets ## Meter Integration: When using `meter_id`, the endpoint automatically applies: - The meter's configured `event_name` filter - The meter's custom filter criteria (if any) - If you also provide `event_name`, it must match the meter's event name ## Example Queries: - Get all events for a customer: `?customer_id=cus_abc123` - Get API request events: `?event_name=api_request` - Get events from last 24 hours: `?start=2024-01-14T10:30:00Z&end=2024-01-15T10:30:00Z` - Get events with meter filtering: `?meter_id=mtr_xyz789` - Paginate results: `?page_size=50&page_number=2`
   * @tags Events
   * @name GetEvents
   * @summary Retrieve events with advanced filtering and pagination
   * @request GET:/events
   * @secure
   * @response `200` `GetEventsResponse` Events retrieved successfully
   * @response `400` `void` Invalid request - invalid query parameters, conflicting meter/event names, or malformed dates
   * @response `401` `void` Unauthorized - invalid or missing API key
   * @response `404` `void` Meter not found - the specified meter_id does not exist
   * @response `422` `void` Unprocessable entity - validation errors in query parameters
   */
  export namespace GetEvents {
    export type RequestParams = {};
    export type RequestQuery = {
      /** Filter events by customer ID */
      customer_id?: string;
      /** Filter events by event name. If both event_name and meter_id are provided, they must match the meter's configured event_name */
      event_name?: string;
      /** Filter events by meter ID. When provided, only events that match the meter's event_name and filter criteria will be returned */
      meter_id?: string;
      /**
       * Number of events to return per page (default: 10)
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number (0-based, default: 0)
       * @format int32
       * @min 0
       */
      page_number?: number;
      /**
       * Filter events created after this timestamp
       * @format date-time
       */
      start?: string;
      /**
       * Filter events created before this timestamp
       * @format date-time
       */
      end?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetEventsResponse;
  }

  /**
   * @description This endpoint allows you to ingest custom events that can be used for: - Usage-based billing and metering - Analytics and reporting - Customer behavior tracking ## Important Notes: - **Duplicate Prevention**: - Duplicate `event_id` values within the same request are rejected (entire request fails) - Subsequent requests with existing `event_id` values are ignored (idempotent behavior) - **Rate Limiting**: Maximum 1000 events per request - **Time Validation**: Events with timestamps older than 1 hour or more than 5 minutes in the future will be rejected - **Metadata Limits**: Maximum 50 key-value pairs per event, keys max 100 chars, values max 500 chars ## Example Usage: ```json { "events": [ { "event_id": "api_call_12345", "customer_id": "cus_abc123", "event_name": "api_request", "timestamp": "2024-01-15T10:30:00Z", "metadata": { "endpoint": "/api/v1/users", "method": "GET", "tokens_used": "150" } } ] } ```
   * @tags Events
   * @name IngestEvents
   * @summary Ingest events for usage-based billing and analytics
   * @request POST:/events/ingest
   * @secure
   * @response `200` `IngestEventsResponse` Events ingested successfully
   * @response `400` `void` Invalid request - validation errors, duplicate event IDs, or invalid timestamps
   * @response `401` `void` Unauthorized - invalid or missing API key
   * @response `413` `void` Payload too large - request exceeds maximum allowed size
   * @response `422` `void` Unprocessable entity - malformed JSON or schema validation errors
   * @response `429` `void` Too many requests - rate limit exceeded
   */
  export namespace IngestEvents {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = IngestEventsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = IngestEventsResponse;
  }

  /**
   * @description Fetch detailed information about a single event using its unique event ID. This endpoint is useful for: - Debugging specific event ingestion issues - Retrieving event details for customer support - Validating that events were processed correctly - Getting the complete metadata for an event ## Event ID Format: The event ID should be the same value that was provided during event ingestion via the `/events/ingest` endpoint. Event IDs are case-sensitive and must match exactly. ## Response Details: The response includes all event data including: - Complete metadata key-value pairs - Original timestamp (preserved from ingestion) - Customer and business association - Event name and processing information ## Example Usage: ```text GET /events/api_call_12345 ```
   * @tags Events
   * @name GetEventById
   * @summary Retrieve a specific event by its unique ID
   * @request GET:/events/{event_id}
   * @secure
   * @response `200` `Event` Event retrieved successfully
   * @response `401` `void` Unauthorized - invalid or missing API key
   * @response `404` `void` Event not found - no event exists with the specified ID for your business
   * @response `422` `void` Unprocessable entity - invalid event ID format
   */
  export namespace GetEventById {
    export type RequestParams = {
      /** Unique event identifier (case-sensitive, must match the ID used during ingestion) */
      eventId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Event;
  }
}

export namespace Invoices {
  /**
   * No description
   * @tags Invoices
   * @name GetPaymentInvoiceNoAuth
   * @request GET:/invoices/payments/{payment_id}
   * @response `200` `(number)[]` PDF document
   * @response `429` `void` Too Many Requests have been sent
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetPaymentInvoiceNoAuth {
    export type RequestParams = {
      paymentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = number[];
  }

  /**
   * No description
   * @tags Invoices
   * @name GetPayoutInvoiceNoAuth
   * @request GET:/invoices/payouts/{payout_id}
   * @response `200` `(number)[]` PDF document
   * @response `404` `void` Payout invoice not found or payout not successful
   * @response `429` `void` Too Many Requests have been sent
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetPayoutInvoiceNoAuth {
    export type RequestParams = {
      payoutId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = number[];
  }

  /**
   * No description
   * @tags Invoices
   * @name GetRefundInvoiceNoAuth
   * @request GET:/invoices/refunds/{refund_id}
   * @response `200` `(number)[]` PDF document
   * @response `429` `void` Too Many Requests have been sent
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetRefundInvoiceNoAuth {
    export type RequestParams = {
      refundId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = number[];
  }
}

export namespace LicenseKeyInstances {
  /**
   * No description
   * @tags License Keys
   * @name ListLicenseKeyInstances
   * @request GET:/license_key_instances
   * @secure
   * @response `200` `ListLicenseKeyInstancesResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListLicenseKeyInstances {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number | null;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number | null;
      /** Filter by license key ID */
      license_key_id?: string | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListLicenseKeyInstancesResponse;
  }

  /**
   * No description
   * @tags License Keys
   * @name GetLicenseKeyInstance
   * @request GET:/license_key_instances/{id}
   * @secure
   * @response `200` `LicenseKeyInstanceResponse` License key instance found
   * @response `404` `void` License key instance not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetLicenseKeyInstance {
    export type RequestParams = {
      /**
       * License key instance ID
       * @example "lki_123"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LicenseKeyInstanceResponse;
  }

  /**
   * No description
   * @tags License Keys
   * @name UpdateLicenseKeyInstance
   * @request PATCH:/license_key_instances/{id}
   * @secure
   * @response `200` `LicenseKeyInstanceResponse` License key instance updated
   * @response `404` `void` License key instance not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace UpdateLicenseKeyInstance {
    export type RequestParams = {
      /**
       * License key instance ID
       * @example "lki_123"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchLicenseKeyInstanceRequest;
    export type RequestHeaders = {};
    export type ResponseBody = LicenseKeyInstanceResponse;
  }
}

export namespace LicenseKeys {
  /**
   * No description
   * @tags License Keys
   * @name ListLicenseKeysHandler
   * @request GET:/license_keys
   * @secure
   * @response `200` `ListLicenseKeysResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListLicenseKeysHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by customer ID */
      customer_id?: string;
      /** Filter by license key status */
      status?: ListLicenseKeysHandlerParams1StatusEnum;
      /** Filter by product ID */
      product_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListLicenseKeysResponse;
  }

  /**
   * No description
   * @tags License Keys
   * @name GetLicenseKeyHandler
   * @request GET:/license_keys/{id}
   * @secure
   * @response `200` `LicenseKeyResponse` License key found
   * @response `404` `void` License key not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetLicenseKeyHandler {
    export type RequestParams = {
      /**
       * License key ID
       * @example "lic_123"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = LicenseKeyResponse;
  }

  /**
   * No description
   * @tags License Keys
   * @name UpdateLicenseKey
   * @request PATCH:/license_keys/{id}
   * @secure
   * @response `200` `LicenseKeyResponse` License key updated successfully
   * @response `400` `void` Cannot set expiry for subscription-based license
   * @response `404` `void` License key not found
   * @response `422` `void` New activation limit is less than current instances count
   * @response `500` `void` Something went wrong :(
   */
  export namespace UpdateLicenseKey {
    export type RequestParams = {
      /**
       * License key ID
       * @example "lic_123"
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchLicenseKeyRequest;
    export type RequestHeaders = {};
    export type ResponseBody = LicenseKeyResponse;
  }
}

export namespace Licenses {
  /**
   * No description
   * @tags Licenses
   * @name ActivateLicenseKey
   * @request POST:/licenses/activate
   * @response `201` `ActivateLicenseKeyResponse` License key instance created
   * @response `403` `void` License key cannot be activated (inactive)
   * @response `404` `void` License key not found
   * @response `422` `void` License key activation limit reached
   * @response `500` `void` Something went wrong :(
   */
  export namespace ActivateLicenseKey {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ActivateLicenseKeyRequest;
    export type RequestHeaders = {};
    export type ResponseBody = ActivateLicenseKeyResponse;
  }

  /**
   * No description
   * @tags Licenses
   * @name DeactivateLicenseKey
   * @request POST:/licenses/deactivate
   * @response `200` `void` License key instance deactivated successfully
   * @response `403` `void` License key instance not found or does not belong to this license key
   * @response `404` `void` License key not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace DeactivateLicenseKey {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = DeactivateLicenseKeyRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Licenses
   * @name ValidateLicenseKey
   * @request POST:/licenses/validate
   * @response `200` `ValidateLicenseKeyResponse` License key validation result
   * @response `422` `void` Invalid request format
   * @response `500` `void` Something went wrong :(
   */
  export namespace ValidateLicenseKey {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = ValidateLicenseKeyRequest;
    export type RequestHeaders = {};
    export type ResponseBody = ValidateLicenseKeyResponse;
  }
}

export namespace Meters {
  /**
   * No description
   * @tags Meters
   * @name ListMetersHandler
   * @request GET:/meters
   * @secure
   * @response `200` `ListMetersResponse` Meters List
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListMetersHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** List archived meters */
      archived?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListMetersResponse;
  }

  /**
   * No description
   * @tags Meters
   * @name CreateMeter
   * @request POST:/meters
   * @secure
   * @response `201` `MeterResponse` Meter created successfully
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateMeter {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateMeterRequest;
    export type RequestHeaders = {};
    export type ResponseBody = MeterResponse;
  }

  /**
   * No description
   * @tags Meters
   * @name GetMeterHandler
   * @request GET:/meters/{id}
   * @secure
   * @response `200` `MeterResponse` Meter details
   * @response `404` `void` Meter not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetMeterHandler {
    export type RequestParams = {
      /** Meter ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MeterResponse;
  }

  /**
   * No description
   * @tags Meters
   * @name DeleteMeter
   * @request DELETE:/meters/{id}
   * @secure
   * @response `204` `void` Meter deleted successfully
   * @response `404` `void` Meter not found
   * @response `500` `void` Something went wrong :(
   */
  export namespace DeleteMeter {
    export type RequestParams = {
      /** Meter ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Meters
   * @name UnarchiveMeter
   * @request POST:/meters/{id}/unarchive
   * @secure
   * @response `200` `void` Meter Unarchived Successfully
   * @response `500` `void` Something went wrong :(
   */
  export namespace UnarchiveMeter {
    export type RequestParams = {
      /** Meter ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}

export namespace Payments {
  /**
   * No description
   * @tags Payments
   * @name ListPaymentsHandler
   * @request GET:/payments
   * @secure
   * @response `200` `GetPaymentsListResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListPaymentsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Get events after this created time
       * @format date-time
       */
      created_at_gte?: string;
      /**
       * Get events created before this time
       * @format date-time
       */
      created_at_lte?: string;
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by customer id */
      customer_id?: string;
      /** Filter by subscription id */
      subscription_id?: string;
      /** Filter by status */
      status?: ListPaymentsHandlerParams1StatusEnum;
      /** filter by Brand id */
      brand_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetPaymentsListResponse;
  }

  /**
   * No description
   * @tags Payments
   * @name CreateOneTimePaymentHandler
   * @request POST:/payments
   * @deprecated
   * @secure
   * @response `200` `CreateOneTimePaymentResponse` One Time payment successfully initiated
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateOneTimePaymentHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateOneTimePaymentRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreateOneTimePaymentResponse;
  }

  /**
   * No description
   * @tags Payments
   * @name GetPaymentHandler
   * @request GET:/payments/{payment_id}
   * @secure
   * @response `200` `PaymentResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetPaymentHandler {
    export type RequestParams = {
      /** Payment Id */
      paymentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PaymentResponse;
  }

  /**
   * No description
   * @tags Payments
   * @name GetPaymentLineItemsHandler
   * @request GET:/payments/{payment_id}/line-items
   * @secure
   * @response `200` `PaymentLineItemsResponse`
   */
  export namespace GetPaymentLineItemsHandler {
    export type RequestParams = {
      /** Payment Id */
      paymentId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PaymentLineItemsResponse;
  }
}

export namespace Payouts {
  /**
   * No description
   * @tags Payouts
   * @name ListPayouts
   * @request GET:/payouts
   * @secure
   * @response `200` `GetPayoutsResponseList` Payouts List
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListPayouts {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Get payouts created after this time (inclusive)
       * @format date-time
       */
      created_at_gte?: string;
      /**
       * Get payouts created before this time (inclusive)
       * @format date-time
       */
      created_at_lte?: string;
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetPayoutsResponseList;
  }
}

export namespace Products {
  /**
   * No description
   * @tags Products
   * @name ListProductsHandler
   * @request GET:/products
   * @secure
   * @response `200` `GetProductsListResponse` Products List
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListProductsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** List archived products */
      archived?: boolean;
      /**
       * Filter products by pricing type:
       * - `true`: Show only recurring pricing products (e.g. subscriptions)
       * - `false`: Show only one-time price products
       * - `null` or absent: Show both types of products
       */
      recurring?: boolean;
      /** filter by Brand id */
      brand_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetProductsListResponse;
  }

  /**
   * No description
   * @tags Products
   * @name CreateProduct
   * @request POST:/products
   * @secure
   * @response `200` `GetProductResponse` Product Created Successfully
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateProduct {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateProductRequest;
    export type RequestHeaders = {};
    export type ResponseBody = GetProductResponse;
  }

  /**
   * No description
   * @tags Products
   * @name ListAllShortLinksHandler
   * @summary Lists all short links created by the business.
   * @request GET:/products/short_links
   * @secure
   * @response `200` `ListShortLinksResponse` Short URLs for the Business
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListAllShortLinksHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by product ID */
      product_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListShortLinksResponse;
  }

  /**
   * No description
   * @tags Products
   * @name GetProductHandler
   * @request GET:/products/{id}
   * @secure
   * @response `200` `GetProductResponse` Product Details
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetProductHandler {
    export type RequestParams = {
      /** Product Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetProductResponse;
  }

  /**
   * No description
   * @tags Products
   * @name DeleteProduct
   * @request DELETE:/products/{id}
   * @secure
   * @response `200` `void` Product Delected Successfully
   * @response `410` `void` Product is deleted
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace DeleteProduct {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Products
   * @name PatchProduct
   * @request PATCH:/products/{id}
   * @secure
   * @response `200` `void` Product Updated Successfully
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace PatchProduct {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchProductRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Products
   * @name UploadProductFile
   * @request PUT:/products/{id}/files
   * @secure
   * @response `200` `UploadProductFileResponse` Aws s3 presigned URL. Upload image to this URL within 60s
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace UploadProductFile {
    export type RequestParams = {
      /** Product Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadProductFile;
    export type RequestHeaders = {};
    export type ResponseBody = UploadProductFileResponse;
  }

  /**
   * No description
   * @tags Products
   * @name UpdateProductImage
   * @request PUT:/products/{id}/images
   * @secure
   * @response `200` `UpdateProductImageResponse` Aws s3 presigned URL. Upload image to this URL within 60s
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace UpdateProductImage {
    export type RequestParams = {
      /** Product Id */
      id: string;
    };
    export type RequestQuery = {
      force_update?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UpdateProductImageResponse;
  }

  /**
 * No description
 * @tags Products
 * @name CreateShortLinkHandler
 * @summary Gives a Short Checkout URL with custom slug for a product.
Uses a Static Checkout URL under the hood.
 * @request POST:/products/{id}/short_links
 * @secure
 * @response `200` `ShortLinkResponse` Short URL
 * @response `404` `void` Product not found
 * @response `409` `void` Slug is already taken
 * @response `500` `void` Something went wrong :(
*/
  export namespace CreateShortLinkHandler {
    export type RequestParams = {
      /** Product Id */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateShortLinkRequest;
    export type RequestHeaders = {};
    export type ResponseBody = ShortLinkResponse;
  }

  /**
   * No description
   * @tags Products
   * @name UndeleteProduct
   * @request POST:/products/{id}/unarchive
   * @secure
   * @response `200` `void` Product Delected Successfully
   * @response `500` `void` Something went wrong :(
   */
  export namespace UndeleteProduct {
    export type RequestParams = {
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}

export namespace Refunds {
  /**
   * No description
   * @tags Refunds
   * @name ListRefunds
   * @request GET:/refunds
   * @secure
   * @response `200` `GetRefundsListResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListRefunds {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Get events after this created time
       * @format date-time
       */
      created_at_gte?: string;
      /**
       * Get events created before this time
       * @format date-time
       */
      created_at_lte?: string;
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by status */
      status?: ListRefundsParams1StatusEnum;
      /** Filter by customer_id */
      customer_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetRefundsListResponse;
  }

  /**
   * No description
   * @tags Refunds
   * @name CreateRefundHandler
   * @request POST:/refunds
   * @secure
   * @response `200` `RefundResponse` Refund successfully initiated
   * @response `400` `void` Invalid Request Parameters
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateRefundHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateRefundRequest;
    export type RequestHeaders = {};
    export type ResponseBody = RefundResponse;
  }

  /**
   * No description
   * @tags Refunds
   * @name GetRefundHandler
   * @request GET:/refunds/{refund_id}
   * @secure
   * @response `200` `RefundResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetRefundHandler {
    export type RequestParams = {
      /** Refund Id */
      refundId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = RefundResponse;
  }
}

export namespace Subscriptions {
  /**
   * No description
   * @tags Subscriptions
   * @name ListSubscriptionsHandler
   * @request GET:/subscriptions
   * @secure
   * @response `200` `GetSubscriptionsListResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace ListSubscriptionsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Get events after this created time
       * @format date-time
       */
      created_at_gte?: string;
      /**
       * Get events created before this time
       * @format date-time
       */
      created_at_lte?: string;
      /**
       * Page size default is 10 max is 100
       * @format int32
       * @min 0
       */
      page_size?: number;
      /**
       * Page number default is 0
       * @format int32
       * @min 0
       */
      page_number?: number;
      /** Filter by customer id */
      customer_id?: string;
      /** Filter by status */
      status?: ListSubscriptionsHandlerParams1StatusEnum;
      /** filter by Brand id */
      brand_id?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetSubscriptionsListResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name CreateSubscriptionHandler
   * @request POST:/subscriptions
   * @deprecated
   * @secure
   * @response `200` `CreateSubscriptionResponse` Subscription successfully initiated
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateSubscriptionHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateSubscriptionRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreateSubscriptionResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name GetSubscriptionHandler
   * @request GET:/subscriptions/{subscription_id}
   * @secure
   * @response `200` `SubscriptionResponse`
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetSubscriptionHandler {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SubscriptionResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name PatchSubscriptionHandler
   * @request PATCH:/subscriptions/{subscription_id}
   * @secure
   * @response `200` `SubscriptionResponse` Subscription successfully updated
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace PatchSubscriptionHandler {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchSubscriptionRequest;
    export type RequestHeaders = {};
    export type ResponseBody = SubscriptionResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name UpdateSubscriptionPlanHandler
   * @request POST:/subscriptions/{subscription_id}/change-plan
   * @secure
   * @response `200` `void` Subscription plan changed
   * @response `500` `void` Something went wrong :(
   */
  export namespace UpdateSubscriptionPlanHandler {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubscriptionPlanReq;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name ChangePlanPreviewHandler
   * @request POST:/subscriptions/{subscription_id}/change-plan/preview
   * @secure
   * @response `200` `ChangePlanPreviewResponse` Preview of subscription plan change
   * @response `500` `void` Something went wrong :(
   */
  export namespace ChangePlanPreviewHandler {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateSubscriptionPlanReq;
    export type RequestHeaders = {};
    export type ResponseBody = ChangePlanPreviewResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name CreateSubscriptionCharge
   * @request POST:/subscriptions/{subscription_id}/charge
   * @secure
   * @response `200` `CreateSubscriptionChargeResponse` Subscription Charge successfully created
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace CreateSubscriptionCharge {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateSubscriptionChargeRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreateSubscriptionChargeResponse;
  }

  /**
   * No description
   * @tags Subscriptions
   * @name Update
   * @request POST:/subscriptions/{subscription_id}/update-payment-method
   * @secure
   * @response `200` `UpdatePaymentMethodResponse` Payment method updated
   * @response `422` `void` Invalid Request Object or Parameters
   * @response `500` `void` Something went wrong :(
   */
  export namespace Update {
    export type RequestParams = {
      /** Subscription Id */
      subscriptionId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePaymentMethodReq;
    export type RequestHeaders = {};
    export type ResponseBody = UpdatePaymentMethodResponse;
  }

  /**
   * @description Get detailed usage history for a subscription that includes usage-based billing (metered components). This endpoint provides insights into customer usage patterns and billing calculations over time. ## What You'll Get: - **Billing periods**: Each item represents a billing cycle with start and end dates - **Meter usage**: Detailed breakdown of usage for each meter configured on the subscription - **Usage calculations**: Total units consumed, free threshold units, and chargeable units - **Historical tracking**: Complete audit trail of usage-based charges ## Use Cases: - **Customer support**: Investigate billing questions and usage discrepancies - **Usage analytics**: Analyze customer consumption patterns over time - **Billing transparency**: Provide customers with detailed usage breakdowns - **Revenue optimization**: Identify usage trends to optimize pricing strategies ## Filtering Options: - **Date range filtering**: Get usage history for specific time periods - **Meter-specific filtering**: Focus on usage for a particular meter - **Pagination**: Navigate through large usage histories efficiently ## Important Notes: - Only returns data for subscriptions with usage-based (metered) components - Usage history is organized by billing periods (subscription cycles) - Free threshold units are calculated and displayed separately from chargeable units - Historical data is preserved even if meter configurations change ## Example Query Patterns: - Get last 3 months: `?start_date=2024-01-01T00:00:00Z&end_date=2024-03-31T23:59:59Z` - Filter by meter: `?meter_id=mtr_api_requests` - Paginate results: `?page_size=20&page_number=1` - Recent usage: `?start_date=2024-03-01T00:00:00Z` (from March 1st to now)
   * @tags Subscriptions
   * @name ListUsageHistoryHandler
   * @summary Retrieve usage-based billing history for a subscription
   * @request GET:/subscriptions/{subscription_id}/usage-history
   * @secure
   * @response `200` `ListUsageHistoryResponse` Usage history retrieved successfully
   * @response `400` `void` Invalid request - malformed parameters or validation errors
   * @response `401` `void` Unauthorized - invalid or missing API key
   * @response `404` `void` Subscription not found - no subscription exists with the specified ID
   * @response `422` `void` Unprocessable entity - invalid query parameter values or date ranges
   * @response `500` `void` Internal server error - please contact support if this persists
   */
  export namespace ListUsageHistoryHandler {
    export type RequestParams = {
      /** Unique subscription identifier */
      subscriptionId: string;
    };
    export type RequestQuery = {
      /**
       * Filter by start date (inclusive)
       * @format date-time
       */
      start_date?: string | null;
      /**
       * Filter by end date (inclusive)
       * @format date-time
       */
      end_date?: string | null;
      /** Filter by specific meter ID */
      meter_id?: string | null;
      /**
       * Page size (default: 10, max: 100)
       * @format int32
       * @min 0
       */
      page_size?: number | null;
      /**
       * Page number (default: 0)
       * @format int32
       * @min 0
       */
      page_number?: number | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListUsageHistoryResponse;
  }
}

export namespace Webhooks {
  /**
   * No description
   * @tags Webhooks
   * @name ListWebhooks
   * @summary List all webhooks
   * @request GET:/webhooks
   * @secure
   * @response `200` `ListWebhooksResponse` List of endpoints
   */
  export namespace ListWebhooks {
    export type RequestParams = {};
    export type RequestQuery = {
      /**
       * Limit the number of returned items
       * @format int32
       */
      limit?: number | null;
      /** The iterator returned from a prior invocation */
      iterator?: string | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListWebhooksResponse;
  }

  /**
   * No description
   * @tags Webhooks
   * @name CreateWebhook
   * @summary Create a new webhook
   * @request POST:/webhooks
   * @secure
   * @response `200` `WebhookDetails` Endpoint created Successfully
   */
  export namespace CreateWebhook {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateWebhookRequest;
    export type RequestHeaders = {};
    export type ResponseBody = WebhookDetails;
  }

  /**
   * No description
   * @tags Webhooks
   * @name GetWebhook
   * @summary Get a webhook by id
   * @request GET:/webhooks/{webhook_id}
   * @secure
   * @response `200` `WebhookDetails` Webhook details retrived.
   * @response `404` `void` Endpoint Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace GetWebhook {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = WebhookDetails;
  }

  /**
   * No description
   * @tags Webhooks
   * @name DeleteWebhook
   * @summary Delete a webhook by id
   * @request DELETE:/webhooks/{webhook_id}
   * @secure
   * @response `200` `void` Webhook has been deleted
   * @response `404` `void` Endpoint Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace DeleteWebhook {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Webhooks
   * @name PatchWebhook
   * @summary Patch a webhook by id
   * @request PATCH:/webhooks/{webhook_id}
   * @secure
   * @response `200` `WebhookDetails` Webhook patched successfully
   * @response `404` `void` Webhook Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace PatchWebhook {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchWebhookRequest;
    export type RequestHeaders = {};
    export type ResponseBody = WebhookDetails;
  }

  /**
   * No description
   * @tags Webhooks
   * @name GetWebhookHeaders
   * @summary Get a webhook by id
   * @request GET:/webhooks/{webhook_id}/headers
   * @secure
   * @response `200` `GetWebhookHeadersResponse` Webhook headers details retrived.
   * @response `404` `void` Endpoint Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace GetWebhookHeaders {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetWebhookHeadersResponse;
  }

  /**
   * No description
   * @tags Webhooks
   * @name PatchWebhookHeaders
   * @summary Patch a webhook by id
   * @request PATCH:/webhooks/{webhook_id}/headers
   * @secure
   * @response `200` `void` Webhook headers patched successfully
   * @response `404` `void` Webhook Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace PatchWebhookHeaders {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = WebhookHeadersReq;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Webhooks
   * @name GetWebhookSecret
   * @summary Get webhook secret by id
   * @request GET:/webhooks/{webhook_id}/secret
   * @secure
   * @response `200` `GetWebhookSecretResponse` Webhook secret retrived.
   * @response `404` `void` Endpoint Not Found
   * @response `500` `void` Something went wrong.
   */
  export namespace GetWebhookSecret {
    export type RequestParams = {
      webhookId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetWebhookSecretResponse;
  }
}

export namespace YourWebhookUrl {
  /**
   * No description
   * @tags Outgoing Webhooks
   * @name DummyHandlerForOutgoingWebhookDocs
   * @request POST:/your-webhook-url
   * @response `200` `void` Webhook processed successfully
   * @response `400` `void` Invalid request
   * @response `401` `void` Invalid webhook signature
   */
  export namespace DummyHandlerForOutgoingWebhookDocs {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = OutgoingWebhook;
    export type RequestHeaders = {
      /** Unique identifier for the webhook */
      "webhook-id": string;
      /** Signature of the Webhook */
      "webhook-signature": string;
      /** Unix timestamp when the webhook was sent */
      "webhook-timestamp": string;
    };
    export type ResponseBody = void;
  }
}
