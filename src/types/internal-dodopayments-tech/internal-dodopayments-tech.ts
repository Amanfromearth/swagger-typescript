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

export enum UboType {
  Director = "director",
  Ubo = "ubo",
  Both = "both",
}

export enum TimeInterval {
  Day = "Day",
  Week = "Week",
  Month = "Month",
  Year = "Year",
}

export enum RiskCategory {
  Low = "low",
  LowMedium = "low_medium",
  Medium = "medium",
  MediumHigh = "medium_high",
  High = "high",
}

export enum RegistrationType {
  PrivateLimited = "PrivateLimited",
  Llp = "Llp",
  SoleProprietor = "SoleProprietor",
  Opc = "Opc",
}

export enum RegistrationStatus {
  Registered = "Registered",
  Unregistered = "Unregistered",
  Individual = "Individual",
}

export enum RateLimitGroup {
  ApiLimit0 = "ApiLimit0",
  ApiLimit1 = "ApiLimit1",
  ApiLimit2 = "ApiLimit2",
}

export enum MonitoringStatus {
  Incomplete = "incomplete",
  Approved = "approved",
  NeedsMoreInformation = "needs_more_information",
  Flagged = "flagged",
  Warned = "warned",
  OnHold = "on_hold",
  Deboarded = "deboarded",
}

export enum MerchantType {
  Individual = "Individual",
  Organization = "Organization",
}

export enum IdentityVerificationStatus {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum CustomVerificationStatus {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
  ResponsePending = "ResponsePending",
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

export enum BusinessVerificationStatus {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum BusinessType {
  Individual = "Individual",
  Private = "Private",
  Public = "Public",
}

export enum AuditTrailSource {
  AutoGenerated = "auto_generated",
  Manual = "manual",
}

export enum ApprovalStatus {
  Approved = "approved",
  Restricted = "restricted",
  Prohibited = "prohibited",
}

/** Enum representing the type of announcement */
export enum AnnouncementType {
  Banner = "banner",
  Sidebar = "sidebar",
  Main = "main",
}

/** Access config model for database */
export interface AccessConfig {
  config: Value;
  /** @format date-time */
  created_at: string;
  email: string;
  /** @format uuid */
  id: string;
  /** @format date-time */
  updated_at: string;
}

/** Announcement model for database */
export interface Announcement {
  /** Enum representing the type of announcement */
  announcement_type: AnnouncementType;
  /** @format date-time */
  created_at?: string | null;
  description?: string | null;
  enabled: boolean;
  /** @format date-time */
  expiry?: string | null;
  headline?: string | null;
  /** @format uuid */
  id: string;
  primary_cta_link?: string | null;
  secondary_cta_link?: string | null;
  sidebar_tag?: string | null;
  /** @format date-time */
  start?: string | null;
  tag?: string | null;
  /** @format date-time */
  updated_at?: string | null;
}

export interface AttachedFile {
  /** @format date-time */
  created_at: string;
  /** @format uuid */
  file_id: string;
  uploaded_by: string;
}

export interface AuditFileResponse {
  audit_description: string;
  /** @format uuid */
  audit_trail_id: string;
  /** @format date-time */
  created_at: string;
  /** @format uuid */
  private_file_id: string;
  uploaded_by: string;
}

export interface AuditTrailItem {
  admin_email: string;
  attached_files: AttachedFile[];
  business_id?: string | null;
  /** @format date-time */
  created_at: string;
  description: string;
  /** @format uuid */
  id: string;
  remarks?: string | null;
  source: AuditTrailSource;
  /** @format date-time */
  updated_at: string;
}

export interface BusinessCategoryResponse {
  approval_status?: null | ApprovalStatus;
  approval_status_reason?: string | null;
  business_id: string;
  category?: string | null;
  flags?: any[] | null;
  hardline_markers?: string | null;
  is_minor: boolean;
  is_service: boolean;
  jurisdiction_risk_level?: string | null;
  monitoring_status?: null | MonitoringStatus;
  monitoring_status_reason?: string | null;
  negative_markers?: string | null;
  positive_markers?: string | null;
  risk_category?: null | RiskCategory;
  risk_category_reason?: string | null;
  sub_category?: string | null;
}

export interface BusinessDeboardingResponse {
  business_id: string;
  /** @format date-time */
  deboarding_date?: string | null;
  deboarding_reason?: string | null;
  /** List of private file IDs attached as evidences */
  evidences: DeboardingEvidence[];
  fine_reason?: string | null;
  /**
   * In lowest denomination, i.e. cents
   * @format int32
   */
  fines_imposed_usd?: number | null;
}

export interface BusinessMonitoringResponse {
  additional_notes?: string | null;
  business_id: string;
  communication_status?: string | null;
  /** @format date-time */
  created_at?: string | null;
  /** @format date-time */
  last_review_date?: string | null;
  legitscript_output?: string | null;
  /** @format date-time */
  next_review_date?: string | null;
  /** Used to automatically calculate next review date */
  review_frequency_interval?: null | TimeInterval;
  /**
   * Used to automatically calculate next review date
   * @format int32
   */
  review_frequency_period?: number | null;
  submitted_to_legitscript?: boolean | null;
  /** @format date-time */
  updated_at?: string | null;
}

export interface BusinessOwnerKycForm {
  address_city?: string | null;
  address_country_code?: string | null;
  address_postal_code?: string | null;
  address_postal_code_abbr?: string | null;
  address_street_1?: string | null;
  address_street_2?: string | null;
  address_subdivision?: string | null;
  address_subdivision_abbr?: string | null;
  birthdate?: string | null;
  /** @format date-time */
  created_at: string;
  email_address?: string | null;
  event_id: string;
  identification_number?: string | null;
  inquiry_id: string;
  inquiry_status: string;
  name_first?: string | null;
  name_last?: string | null;
  name_middle?: string | null;
  note?: string | null;
  phone_number?: string | null;
  reviewer_comment?: string | null;
  selected_id_class?: string | null;
  social_security_number?: string | null;
  status?: null | IdentityVerificationStatus;
}

export interface BusinessOwnerKycFormResponse {
  items: BusinessOwnerKycForm[];
  owner: string;
  /** @format uuid */
  user_id: string;
}

/** Request to create a new announcement */
export interface CreateAnnouncementRequest {
  /** Enum representing the type of announcement */
  announcement_type: AnnouncementType;
  description?: string | null;
  enabled: boolean;
  /** @format date-time */
  expiry?: string | null;
  headline?: string | null;
  primary_cta_link?: string | null;
  secondary_cta_link?: string | null;
  sidebar_tag?: string | null;
  /** @format date-time */
  start?: string | null;
  tag?: string | null;
}

export interface CreateAuditTrailRequest {
  /** IDs of files from the private_files table to attach to this audit trail */
  attached_file_ids: string[];
  business_id: string;
  description: string;
  remarks?: string | null;
}

export interface CreateAuditTrailResponse {
  /** @format date-time */
  created_at: string;
  /** @format uuid */
  id: string;
}

export interface CreateCustomVerificationFormRequest {
  form_builder_json: any;
}

export interface CreatePartnerApiKeyRequest {
  name?: string | null;
}

export interface CreatePartnerApiKeyResponse {
  api_key: string;
  api_key_id: string;
  /** @format date-time */
  created_at: string;
  /** @format date-time */
  expires_at: string;
  name?: string | null;
  partner_id: string;
}

export interface CreatePartnerRequest {
  name: string;
  remarks?: string | null;
}

export interface CreatePartnerResponse {
  partner_id: string;
}

export interface DeboardingEvidence {
  /** @format date-time */
  created_at: string;
  /** @format uuid */
  file_id: string;
  uploaded_by: string;
}

export interface GetAuditTrailsListResponse {
  items: AuditTrailItem[];
}

export interface GetAuditTrailsQueryParams {
  admin_email?: string | null;
  business_id?: string | null;
  /** @format date-time */
  end_date?: string | null;
  /**
   * Page number default is 0
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /**
   * Page size default is 10 max is 100
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  source?: null | AuditTrailSource;
  /** @format date-time */
  start_date?: string | null;
}

export interface GetBusinessItem {
  business_id: string;
  live_mode_enabled: boolean;
  live_payments_enabled: boolean;
  logo: string;
  name?: string | null;
}

export interface GetBusinessResponse {
  adaptive_pricing_enabled: boolean;
  additional_verification_reason_for_hold?: string | null;
  additional_verification_status?: null | BusinessVerificationStatus;
  allow_customer_credits_purchase: boolean;
  allow_customer_credits_usage: boolean;
  auto_approve_brand: boolean;
  business_id: string;
  business_type?: null | BusinessType;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  description?: string | null;
  enable_type_change: boolean;
  force_3ds: boolean;
  live_mode_enabled: boolean;
  live_payments_enabled: boolean;
  logo: string;
  name?: string | null;
  owner: string;
  payout_bank_info_reason_for_hold?: string | null;
  payout_bank_info_status?: null | BusinessVerificationStatus;
  payout_compliance_reason_for_hold?: string | null;
  payout_compliance_status?: null | BusinessVerificationStatus;
  reason_for_hold?: string | null;
  /** @format int32 */
  refund_window: number;
  show_payout_forms: boolean;
  social_links?: any;
  statement_descriptor?: string | null;
  submit_additional_verification_enabled: boolean;
  submit_payout_bank_info_enabled: boolean;
  submit_payout_compliance_enabled: boolean;
  submit_verification_enabled: boolean;
  support_email?: string | null;
  url?: string | null;
  verification_status?: null | BusinessVerificationStatus;
}

export interface GetPartnerResponse {
  /** @format date-time */
  created_at: string;
  id: string;
  name: string;
  remarks?: string | null;
  status: boolean;
  /** @format date-time */
  updated_at: string;
}

export interface GetPrivateFileResponse {
  url: string;
}

export interface GetRateLimitGroupResponse {
  group: RateLimitGroup;
}

export interface IdentityVerificationStatusResponse {
  reason_for_hold?: string | null;
  submit_verification_enabled: boolean;
  verification_status?: null | IdentityVerificationStatus;
}

/** Query parameters for listing access configs */
export interface ListAccessConfigsQueryParams {
  /**
   * @format int32
   * @min 0
   */
  page_number?: number | null;
  /**
   * @format int32
   * @min 0
   */
  page_size?: number | null;
  /** Search by email (case-insensitive partial match) */
  search?: string | null;
}

/** Response for listing access configs */
export interface ListAccessConfigsResponse {
  items: AccessConfig[];
  /**
   * @format int32
   * @min 0
   */
  page_number: number;
  /**
   * @format int32
   * @min 0
   */
  page_size: number;
}

export interface ListAdditionalVerificationFormRecordsResponse {
  items: SuperAdminAdditionalVerificationRecordResponse[];
}

export interface ListAnnouncementsResponse {
  items: Announcement[];
}

export interface ListBankVerificationFormRecordsResponse {
  items: SuperAdminBankVerificationRecordResponse[];
}

export interface ListBankVerificationV2FormRecordsResponse {
  items: SuperAdminBankVerificationV2RecordResponse[];
}

export interface ListBusinessVerificationFormRecordsResponse {
  items: SuperAdminBusinessVerificationRecordResponse[];
}

export interface ListBusinessVerificationV2FormRecordsResponse {
  items: SuperAdminBusinessVerificationV2RecordResponse[];
}

export interface ListCustomVerificationFormRecordsResponse {
  items: SuperAdminCustomVerificationFormRecordResponse[];
}

export interface ListKycVerificationV2Response {
  items: SuperAdminKycVerificationV2Record[];
}

export interface ListPartnerApiKeysResponse {
  items: PartnerApiKeyItem[];
}

export interface ListPartnersResponse {
  items: PartnerItem[];
}

export interface ListPayoutComplianceVerificationFormRecordsResponse {
  items: SuperAdminPayoutComplianceVerificationRecordResponse[];
}

export interface ListPayoutComplianceVerificationV2FormRecordsResponse {
  items: SuperAdminPayoutComplianceVerificationV2RecordResponse[];
}

export interface ListUserVerificationFormRecordsResponse {
  items: SuperAdminIdentityVerificationRecord[];
}

/** Response for GET my access config */
export interface MyAccessConfigResponse {
  config: Value;
  /** @format date-time */
  created_at?: string | null;
  email: string;
  /** @format uuid */
  id?: string | null;
  /** @format date-time */
  updated_at?: string | null;
}

export interface PartnerApiKeyItem {
  /** @format date-time */
  created_at: string;
  /** @format date-time */
  expires_at: string;
  name?: string | null;
  partner_id: string;
  prefix: string;
}

export interface PartnerItem {
  /** @format date-time */
  created_at: string;
  id: string;
  name: string;
  remarks?: string | null;
  status: boolean;
  /** @format date-time */
  updated_at: string;
}

export interface PatchApprovalStatusRequest {
  approval_status: ApprovalStatus;
  /** IDs of files from the private_files table to attach to this audit trail */
  attached_file_ids: string[];
  reason?: string | null;
}

export interface PatchAuditTrailRequest {
  remarks?: string | null;
}

export interface PatchBusinessCategoryRequest {
  category?: string | null;
  flags?: any[] | null;
  hardline_markers?: string | null;
  is_minor?: boolean | null;
  is_service?: boolean | null;
  jurisdiction_risk_level?: string | null;
  negative_markers?: string | null;
  positive_markers?: string | null;
  sub_category?: string | null;
}

export interface PatchBusinessDeboardingRequest {
  /**
   * If not provided, the current timestamp will be used on new entries.
   * @format date-time
   */
  deboarding_date?: string | null;
  deboarding_reason?: string | null;
  /** IDs of files from the private_files table to attach as evidences */
  evidences?: string[];
  fine_reason?: string | null;
  /**
   * In lowest denomination, i.e. cents
   * @format int32
   */
  fines_imposed_usd?: number | null;
}

export interface PatchBusinessMonitoringRequest {
  additional_notes?: string | null;
  communication_status?: string | null;
  /**
   * If provided, it will be used to calculate the next_review_date.
   * @format date-time
   */
  last_review_date?: string | null;
  legitscript_output?: string | null;
  /**
   * If provided, it will override the calculated next_review_date.
   * @format date-time
   */
  next_review_date?: string | null;
  /**
   * If set, the next_review_date will be calculated based
   * on the provided `review_frequency_interval`.
   * Otherwise, we fallback to the stored value of `review_frequency_interval`.
   */
  review_frequency_interval?: null | TimeInterval;
  /**
   * If set, the next_review_date will be calculated based
   * on the provided `review_frequency_period`.
   * Otherwise, we fallback to the stored value of `review_frequency_period`.
   * @format int32
   */
  review_frequency_period?: number | null;
  submitted_to_legitscript?: boolean | null;
}

export interface PatchBusinessRateLimitGroup {
  group: RateLimitGroup;
}

export interface PatchBusinessRequest {
  additional_verification_reason_for_hold?: string | null;
  additional_verification_status?: null | BusinessVerificationStatus;
  allow_customer_credits_purchase?: boolean | null;
  allow_customer_credits_usage?: boolean | null;
  auto_approve_brand?: boolean | null;
  country?: null | CountryCodeAlpha2;
  enable_type_change?: boolean | null;
  force_3ds?: boolean | null;
  live_mode_enabled?: boolean | null;
  live_payments_enabled?: boolean | null;
  name?: string | null;
  payout_bank_info_reason_for_hold?: string | null;
  payout_bank_info_status?: null | BusinessVerificationStatus;
  payout_compliance_reason_for_hold?: string | null;
  payout_compliance_status?: null | BusinessVerificationStatus;
  reason_for_hold?: string | null;
  /** @format int32 */
  refund_window?: number | null;
  show_payout_forms?: boolean | null;
  social_links?: any;
  statement_descriptor?: string | null;
  submit_additional_verification_enabled?: boolean | null;
  submit_payout_bank_info_enabled?: boolean | null;
  submit_payout_compliance_enabled?: boolean | null;
  submit_verification_enabled?: boolean | null;
  url?: string | null;
  verification_status?: null | BusinessVerificationStatus;
}

export interface PatchIdentityVerificationStatus {
  reason_for_hold?: string | null;
  status?: null | IdentityVerificationStatus;
  submit_verification_enabled?: boolean | null;
}

export interface PatchMonitoringStatusRequest {
  /** IDs of files from the private_files table to attach to this audit trail */
  attached_file_ids: string[];
  monitoring_status: MonitoringStatus;
  reason?: string | null;
}

export interface PatchRiskCategoryRequest {
  /** IDs of files from the private_files table to attach to this audit trail */
  attached_file_ids: string[];
  reason?: string | null;
  risk_category: RiskCategory;
}

export interface PatchUserLoginAccessRequest {
  enabled: boolean;
}

export interface PrivateFileResponse {
  /** @format uuid */
  image_id: string;
  url: string;
}

export interface SuperAdminAdditionalVerificationRecordResponse {
  /** @format date-time */
  approved_at?: string | null;
  business_id: string;
  business_pan_no?: string | null;
  /** @format uuid */
  business_pan_photo_id?: string | null;
  /** @format date-time */
  created_at: string;
  /** @format uuid */
  customer_contract_id?: string | null;
  extra_docs: string[];
  /** @format uuid */
  id: string;
  internal_notes?: string | null;
  remarks?: string | null;
  /** @format uuid */
  scope_of_work_id?: string | null;
  status: BusinessVerificationStatus;
  tax_id?: string | null;
  /** @format date-time */
  updated_at: string;
  /** @format uuid */
  website_proof_id?: string | null;
}

export interface SuperAdminBankVerificationRecordResponse {
  /** @format date-time */
  approved_at?: string | null;
  bank_acc_business_name?: string | null;
  bank_acc_country?: null | CountryCodeAlpha2;
  bank_acc_holder_name?: string | null;
  bank_acc_no?: string | null;
  /** @format uuid */
  bank_doc_id?: string | null;
  business_id: string;
  /** @format date-time */
  created_at: string;
  currency?: null | Currency;
  extra_docs: string[];
  iban?: string | null;
  /** @format uuid */
  id: string;
  ifsc?: string | null;
  internal_notes?: string | null;
  remarks?: string | null;
  routing_no?: string | null;
  status: BusinessVerificationStatus;
  swift?: string | null;
  /** @format date-time */
  updated_at: string;
}

export interface SuperAdminBankVerificationV2RecordResponse {
  /** @format date-time */
  approved_at?: string | null;
  bank_acc_business_name?: string | null;
  bank_acc_country?: null | CountryCodeAlpha2;
  bank_acc_holder_name?: string | null;
  bank_acc_no?: string | null;
  /** @format uuid */
  bank_doc_id?: string | null;
  business_id: string;
  city?: string | null;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  currency?: null | Currency;
  extra_docs: string[];
  iban?: string | null;
  /** @format uuid */
  id: string;
  ifsc?: string | null;
  internal_notes?: string | null;
  /** @format uuid */
  phone_no_id?: string | null;
  phone_number?: string | null;
  remarks?: string | null;
  routing_no?: string | null;
  state?: string | null;
  status: BusinessVerificationStatus;
  street?: string | null;
  swift?: string | null;
  /** @format date-time */
  updated_at: string;
  zipcode?: string | null;
}

export interface SuperAdminBusinessVerificationRecordResponse {
  business_id: string;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  description?: string | null;
  exact_business_name?: string | null;
  extra_docs: string[];
  /** @format uuid */
  id: string;
  internal_notes?: string | null;
  line_of_business?: string | null;
  live_website?: boolean | null;
  registration_status?: null | RegistrationStatus;
  remarks?: string | null;
  status: BusinessVerificationStatus;
  /** @format date-time */
  updated_at: string;
  url?: string | null;
}

export interface SuperAdminBusinessVerificationV2RecordResponse {
  business_id: string;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  description?: string | null;
  exact_business_name?: string | null;
  extra_docs: string[];
  /** @format uuid */
  id: string;
  /** @format uuid */
  incorporation_doc_id?: string | null;
  internal_notes?: string | null;
  line_of_business?: string | null;
  live_website?: boolean | null;
  /** @format date */
  registration_date?: string | null;
  registration_no?: string | null;
  registration_status?: null | RegistrationStatus;
  remarks?: string | null;
  status: BusinessVerificationStatus;
  /** @format uuid */
  tax_doc_id?: string | null;
  tax_no?: string | null;
  ubo: UboData[];
  /** @format date-time */
  updated_at: string;
  url?: string | null;
}

export interface SuperAdminCustomVerificationFormRecordResponse {
  /** @format date-time */
  approved_at?: string | null;
  business_id: string;
  /** @format date-time */
  created_at: string;
  extra_docs: string[];
  form_builder_json: any;
  /** @format uuid */
  id: string;
  internal_notes?: string | null;
  remarks?: string | null;
  status: CustomVerificationStatus;
  /** @format date-time */
  submitted_at?: string | null;
  /** @format date-time */
  updated_at: string;
}

export interface SuperAdminIdentityVerificationRecord {
  aadhar_no?: string | null;
  /** @format uuid */
  aadhar_photo_id?: string | null;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  /** @format date */
  dob?: string | null;
  extra_docs: string[];
  full_name: string;
  /** @format uuid */
  id: string;
  identity_document_no?: string | null;
  /** @format uuid */
  identity_document_photo_id?: string | null;
  internal_notes?: string | null;
  pan_no?: string | null;
  /** @format uuid */
  pan_photo_id?: string | null;
  /** @format uuid */
  recent_photo_id?: string | null;
  remarks?: string | null;
  status: IdentityVerificationStatus;
  /** @format date-time */
  updated_at: string;
  username: string;
  work_email: string;
}

export interface SuperAdminKycVerificationV2Record {
  /** @format date-time */
  created_at: string;
  inquiry_id: string;
  inquiry_status: string;
  status?: null | IdentityVerificationStatus;
  /** @format uuid */
  user_id: string;
}

export interface SuperAdminPayoutComplianceVerificationRecordResponse {
  active_nffe?: boolean | null;
  /** @format date-time */
  approved_at?: string | null;
  business_id: string;
  city?: string | null;
  country?: null | CountryCodeAlpha2;
  /** @format date-time */
  created_at: string;
  extra_docs: string[];
  /** @format uuid */
  id: string;
  internal_notes?: string | null;
  is_us_citizen?: boolean | null;
  /** @format uuid */
  key_stake_holder_pan_id?: string | null;
  merchant_type?: null | MerchantType;
  /** @format uuid */
  registration_doc_id?: string | null;
  registration_type?: null | RegistrationType;
  remarks?: string | null;
  stakeholder_pan_ids?: any[] | null;
  state?: string | null;
  status: BusinessVerificationStatus;
  street?: string | null;
  /** @format uuid */
  tax_doc_id?: string | null;
  /** @format uuid */
  tax_form_id?: string | null;
  /** @format date-time */
  updated_at: string;
  zipcode?: string | null;
}

export interface SuperAdminPayoutComplianceVerificationV2RecordResponse {
  /** @format date-time */
  approved_at?: string | null;
  business_id: string;
  /** @format date-time */
  created_at: string;
  extra_docs?: any[] | null;
  /** @format uuid */
  id: string;
  internal_notes?: string | null;
  remarks?: string | null;
  status: BusinessVerificationStatus;
  /** @format uuid */
  tax_doc_id?: string | null;
  /** @format date-time */
  updated_at: string;
}

export interface UboData {
  /** @format uuid */
  id_card_doc_id: string;
  id_card_number: string;
  name: string;
  ubo_type: UboType;
}

export interface UpdateAdditionalBusinessVerificationRequest {
  business_pan_no?: string | null;
  /** @format uuid */
  business_pan_photo_id?: string | null;
  /** @format uuid */
  customer_contract_id?: string | null;
  internal_notes?: string | null;
  remarks?: string | null;
  /** @format uuid */
  scope_of_work_id?: string | null;
  status?: null | BusinessVerificationStatus;
  tax_id?: string | null;
  /** @format uuid */
  website_proof_id?: string | null;
}

/** Request to update an announcement */
export interface UpdateAnnouncementRequest {
  announcement_type?: null | AnnouncementType;
  description?: string | null;
  enabled?: boolean | null;
  /** @format date-time */
  expiry?: string | null;
  headline?: string | null;
  primary_cta_link?: string | null;
  secondary_cta_link?: string | null;
  sidebar_tag?: string | null;
  /** @format date-time */
  start?: string | null;
  tag?: string | null;
}

export interface UpdateBankVerificationRequest {
  bank_acc_business_name?: string | null;
  bank_acc_country?: null | CountryCodeAlpha2;
  bank_acc_holder_name?: string | null;
  bank_acc_no?: string | null;
  /** @format uuid */
  bank_doc_id?: string | null;
  currency?: null | Currency;
  iban?: string | null;
  ifsc?: string | null;
  internal_notes?: string | null;
  remarks?: string | null;
  routing_no?: string | null;
  status?: null | BusinessVerificationStatus;
  swift?: string | null;
}

export interface UpdateBankVerificationV2Request {
  bank_acc_business_name?: string | null;
  bank_acc_country?: null | CountryCodeAlpha2;
  bank_acc_holder_name?: string | null;
  bank_acc_no?: string | null;
  /** @format uuid */
  bank_doc_id?: string | null;
  city?: string | null;
  country?: null | CountryCodeAlpha2;
  currency?: null | Currency;
  iban?: string | null;
  ifsc?: string | null;
  internal_notes?: string | null;
  /** @format uuid */
  phone_no_id?: string | null;
  remarks?: string | null;
  routing_no?: string | null;
  state?: string | null;
  status?: null | BusinessVerificationStatus;
  street?: string | null;
  swift?: string | null;
  zipcode?: string | null;
}

export interface UpdateBusinessVerificationRequest {
  country?: null | CountryCodeAlpha2;
  description?: string | null;
  exact_business_name?: string | null;
  internal_notes?: string | null;
  line_of_business?: string | null;
  live_website?: boolean | null;
  registration_status?: null | RegistrationStatus;
  remarks?: string | null;
  status?: null | BusinessVerificationStatus;
  url?: string | null;
}

export interface UpdateBusinessVerificationV2Request {
  country?: null | CountryCodeAlpha2;
  description?: string | null;
  exact_business_name?: string | null;
  /** @format uuid */
  incorporation_doc_id?: string | null;
  internal_notes?: string | null;
  line_of_business?: string | null;
  live_website?: boolean | null;
  /** @format date */
  registration_date?: string | null;
  registration_no?: string | null;
  registration_status?: null | RegistrationStatus;
  remarks?: string | null;
  status?: null | BusinessVerificationStatus;
  /** @format uuid */
  tax_doc_id?: string | null;
  tax_no?: string | null;
  url?: string | null;
}

export interface UpdateCustomVerificationFormExtraDocsRequest {
  extra_docs: string[];
}

export interface UpdateCustomVerificationFormStatusRequest {
  form_builder_json?: any;
  internal_notes?: string | null;
  remarks?: string | null;
  status?: null | CustomVerificationStatus;
}

export interface UpdateIdentityVerificationRemarks {
  internal_notes?: string | null;
  remarks?: string | null;
  status?: null | IdentityVerificationStatus;
}

export interface UpdatePartnerRequest {
  name?: string | null;
  remarks?: string | null;
  status?: boolean | null;
}

export interface UpdatePayoutComplianceVerificationRequest {
  active_nffe?: boolean | null;
  city?: string | null;
  country?: null | CountryCodeAlpha2;
  internal_notes?: string | null;
  is_us_citizen?: boolean | null;
  /** @format uuid */
  key_stake_holder_pan_id?: string | null;
  merchant_type?: null | MerchantType;
  /** @format uuid */
  registration_doc_id?: string | null;
  registration_type?: null | RegistrationType;
  remarks?: string | null;
  stakeholder_pan_ids?: any[] | null;
  state?: string | null;
  status?: null | BusinessVerificationStatus;
  street?: string | null;
  /** @format uuid */
  tax_doc_id?: string | null;
  /** @format uuid */
  tax_form_id?: string | null;
  zipcode?: string | null;
}

export interface UpdatePayoutComplianceVerificationV2Request {
  internal_notes?: string | null;
  remarks?: string | null;
  status?: null | BusinessVerificationStatus;
  /** @format uuid */
  tax_doc_id?: string | null;
}

export interface UploadExtraDocsRequest {
  extra_docs: string[];
}

/** Request to upsert access config for a user */
export interface UpsertAccessConfigRequest {
  config: Value;
  email: string;
}

export interface UserProfileResponse {
  first_name?: string | null;
  image: string;
  last_name?: string | null;
  phone_number?: string | null;
}

export type Value = any;

export interface ListAccessConfigsHandlerParams {
  /** Search by email (case-insensitive partial match) */
  search?: string;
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
}

export interface GetAnnouncementsHandlerParams {
  enabled?: boolean;
  /** Enum representing the type of announcement */
  status?: StatusEnum;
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
}

/** Enum representing the type of announcement */
export enum StatusEnum {
  Banner = "banner",
  Sidebar = "sidebar",
  Main = "main",
}

/** Enum representing the type of announcement */
export enum GetAnnouncementsHandlerParams1StatusEnum {
  Banner = "banner",
  Sidebar = "sidebar",
  Main = "main",
}

export interface GetAnnouncementHandlerParams {
  /**
   * Announcement UUID
   * @format uuid
   */
  id: string;
}

export interface DeleteAnnouncementHandlerParams {
  /**
   * Announcement UUID
   * @format uuid
   */
  id: string;
}

export interface UpdateAnnouncementHandlerParams {
  /**
   * Announcement UUID
   * @format uuid
   */
  id: string;
}

export interface GetAuditTrailsHandlerParams {
  business_id?: string;
  admin_email?: string;
  source?: AuditTrailSource;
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
  /** @format date-time */
  start_date?: string;
  /** @format date-time */
  end_date?: string;
}

export interface GetAuditFilesHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchAuditTrailHandlerParams {
  /**
   * Audit trail id
   * @format uuid
   */
  id: string;
}

export interface GetBusinessCategoryHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchBusinessCategoryHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchApprovalStatusHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchMonitoringStatusHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchRiskCategoryHandlerParams {
  /** Business id */
  businessId: string;
}

export interface GetBusinessDeboardingHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchBusinessDeboardingHandlerParams {
  /** Business id */
  businessId: string;
}

export interface GetBusinessMonitoringHandlerParams {
  /** Business id */
  businessId: string;
}

export interface PatchBusinessMonitoringHandlerParams {
  /** Business id */
  businessId: string;
}

export interface ListBusinessVerificationRecordsParams {
  business_id?: string;
  status?: StatusEnum1;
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
  latest?: boolean;
}

export enum StatusEnum1 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListBusinessVerificationRecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListAdditionalVerificationRecordsParams {
  business_id?: string;
  status?: StatusEnum2;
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
  latest?: boolean;
}

export enum StatusEnum2 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListAdditionalVerificationRecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListBankVerificationRecordsParams {
  business_id?: string;
  status?: StatusEnum3;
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
  latest?: boolean;
}

export enum StatusEnum3 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListBankVerificationRecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListPayoutComplianceVerificationRecordsParams {
  business_id?: string;
  status?: StatusEnum4;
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
  latest?: boolean;
}

export enum StatusEnum4 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListPayoutComplianceVerificationRecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListBusinessVerificationV2RecordsParams {
  business_id?: string;
  status?: StatusEnum5;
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
  latest?: boolean;
}

export enum StatusEnum5 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListBusinessVerificationV2RecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListBankVerificationV2RecordsParams {
  business_id?: string;
  status?: StatusEnum6;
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
  latest?: boolean;
}

export enum StatusEnum6 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListBankVerificationV2RecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface ListCustomVerificationFormsHandlerParams {
  /** Optional business id filter */
  business_id?: string;
  /** Optional status filter */
  status?: CustomVerificationStatus;
  /**
   * Page number (default: 0)
   * @min 0
   */
  page_number?: number;
  /**
   * Page size (default: 10)
   * @min 0
   */
  page_size?: number;
}

export interface ListPayoutComplianceVerificationV2RecordsParams {
  business_id?: string;
  status?: StatusEnum7;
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
  latest?: boolean;
}

export enum StatusEnum7 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListPayoutComplianceVerificationV2RecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface GetBusinessSuperadminHandlerParams {
  /** Business id */
  businessId: string;
}

export interface UpdateBusinessParams {
  /** Business id */
  businessId: string;
}

export interface GetBusinessRatelimitGroupParams {
  /** Business id */
  businessId: string;
}

export interface UpdateBusinessRatelimitGroupParams {
  /** Business id */
  businessId: string;
}

export interface GetBusinessVerificationRecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface GetAdditionalBusinessVerificationRecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface UpdateAdditionalBusinessVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Additional verification record ID */
  recordId: string;
}

export interface UploadExtraDocsToAdditionalVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Additional verification record ID */
  recordId: string;
}

export interface GetBankVerificationRecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface UpdateBankVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Bank verification record ID */
  recordId: string;
}

export interface UploadExtraDocsToBankVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Bank verification record ID */
  recordId: string;
}

export interface GetPayoutComplianceVerificationRecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface UpdatePayoutComplianceVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Payout compliance verification record ID */
  recordId: string;
}

export interface UploadExtraDocsToPayoutComplianceVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Payout compliance verification record ID */
  recordId: string;
}

export interface GetBusinessVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface GetBankVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface UpdateBankVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
  /**
   * Bank verification record ID
   * @format uuid
   */
  recordId: string;
}

export interface ListBusinessCustomVerificationFormsHandlerParams {
  /** Optional status filter */
  status?: CustomVerificationStatus;
  /** Business id */
  businessId: string;
}

export interface CreateCustomVerificationFormHandlerParams {
  /** Business id */
  businessId: string;
}

export interface UpdateCustomVerificationFormStatusHandlerParams {
  /** Business id */
  businessId: string;
  /**
   * Form id
   * @format uuid
   */
  id: string;
}

export interface UpdateCustomVerificationFormExtraDocsHandlerParams {
  /** Business id */
  businessId: string;
  /**
   * Form id
   * @format uuid
   */
  id: string;
}

export interface GetBusinessOwnerKycVerificationFormsHandlerParams {
  /** @min 0 */
  page_number?: number | null;
  /** @min 0 */
  page_size?: number | null;
  /** Business id */
  businessId: string;
}

export interface GetPayoutComplianceVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
}

export interface UpdatePayoutComplianceVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
  /**
   * Payout compliance verification record ID
   * @format uuid
   */
  recordId: string;
}

export interface UpdateBusinessVerificationV2RecordHandlerParams {
  /** Business ID */
  businessId: string;
  /**
   * Verification record ID
   * @format uuid
   */
  recordId: string;
}

export interface UpdateBusinessVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Verification record ID */
  recordId: string;
}

export interface UploadExtraDocsToBusinessVerificationRecordParams {
  /** Business ID */
  businessId: string;
  /** Verification record ID */
  recordId: string;
}

export interface ListPartnersParams {
  /** @format int64 */
  page_size?: number | null;
  /** @format int64 */
  page_number?: number | null;
  status?: boolean | null;
}

export interface GetPartnerParams {
  /** Partner ID */
  id: string;
}

export interface UpdatePartnerParams {
  /** Partner ID */
  id: string;
}

export interface ListPartnerApiKeysParams {
  /** Partner ID */
  id: string;
}

export interface CreatePartnerApiKeyParams {
  /** Partner ID */
  id: string;
}

export interface DeletePartnerApiKeyParams {
  /** Partner ID */
  id: string;
  /** API Key ID (prefix) */
  apiKeyId: string;
}

export interface GetPrivateFileParams {
  /**
   * File UUID
   * @format uuid
   */
  uuid: string;
}

export interface ListKycVerificationV2RecordsParams {
  /** @format int32 */
  page_size?: number | null;
  /** @format int32 */
  page_number?: number | null;
  status?: null | IdentityVerificationStatus;
}

export interface ListUserVerificationRecordsParams {
  full_name?: string;
  username?: string;
  status?: StatusEnum8;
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
  latest?: boolean;
  format?: string;
  /** @format date-time */
  start?: string;
  /** @format date-time */
  end?: string;
}

export enum StatusEnum8 {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export enum ListUserVerificationRecordsParams1StatusEnum {
  Success = "Success",
  Fail = "Fail",
  Review = "Review",
  Hold = "Hold",
}

export interface GetBusinessesOfUserHandlerParams {
  username: string;
}

export interface UpdateUserLoginAccessParams {
  /** Username (same as email) */
  username: string;
}

export interface GetUserProfileParams {
  username: string;
}

export interface GetKycVerificationV2RecordHandlerParams {
  /** User email */
  username: string;
}

export interface GetIdentityVerificationRecordHandlerParams {
  /** username */
  username: string;
}

export interface GetUserIdentityVerificationStatusParams {
  /** Username (same as email) */
  username: string;
}

export interface UpdateUserIdentityVerificationStatusParams {
  /** Username (same as email) */
  username: string;
}

export interface UpdateIdentityVerificationHandlerParams {
  /** username */
  username: string;
  /**
   * Record ID
   * @format uuid
   */
  recordId: string;
}

export interface UploadExtraDocsToIdentityVerificationRecordParams {
  /** username */
  username: string;
  /**
   * Record ID
   * @format uuid
   */
  recordId: string;
}

export namespace Superadmin {
  /**
   * @description Get a paginated list of all access configs. Only accessible by users with Editor role whose email is in ACCESS_CONTROL_ADMIN_EMAILS environment variable.
   * @tags Access Control
   * @name ListAccessConfigsHandler
   * @summary List Access Configs
   * @request GET:/superadmin/access-control
   * @secure
   * @response `200` `ListAccessConfigsResponse` List of access configs
   * @response `403` `void` Forbidden - not an access control admin
   * @response `500` `void` Server error
   */
  export namespace ListAccessConfigsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /** Search by email (case-insensitive partial match) */
      search?: string;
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
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListAccessConfigsResponse;
  }

  /**
   * @description Add or update access config for a user. Only accessible by users with Editor role whose email is in ACCESS_CONTROL_ADMIN_EMAILS environment variable.
   * @tags Access Control
   * @name UpsertAccessConfigHandler
   * @summary Upsert Access Config
   * @request PATCH:/superadmin/access-control
   * @secure
   * @response `200` `AccessConfig` Access config upserted successfully
   * @response `400` `void` Invalid request
   * @response `403` `void` Forbidden - not an access control admin
   * @response `500` `void` Server error
   */
  export namespace UpsertAccessConfigHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = UpsertAccessConfigRequest;
    export type RequestHeaders = {};
    export type ResponseBody = AccessConfig;
  }

  /**
   * @description Get the access config for the currently authenticated user. Returns the config if found, or an empty config object if not found.
   * @tags Access Control
   * @name GetMyAccessConfigHandler
   * @summary Get My Access Config
   * @request GET:/superadmin/access-control/me
   * @secure
   * @response `200` `MyAccessConfigResponse` User's access config
   * @response `500` `void` Server error
   */
  export namespace GetMyAccessConfigHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = MyAccessConfigResponse;
  }

  /**
   * @description Get a paginated list of all announcements.
   * @tags Announcements
   * @name GetAnnouncementsHandler
   * @summary Get Announcements
   * @request GET:/superadmin/announcements
   * @secure
   * @response `200` `ListAnnouncementsResponse` List of announcements
   */
  export namespace GetAnnouncementsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      enabled?: boolean;
      /** Enum representing the type of announcement */
      status?: GetAnnouncementsHandlerParams1StatusEnum;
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
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListAnnouncementsResponse;
  }

  /**
   * @description Create a new announcement.
   * @tags Announcements
   * @name CreateAnnouncementHandler
   * @summary Create Announcement
   * @request POST:/superadmin/announcements
   * @secure
   * @response `201` `Announcement` Announcement created successfully
   * @response `400` `void` Invalid request
   * @response `500` `void` Server error
   */
  export namespace CreateAnnouncementHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAnnouncementRequest;
    export type RequestHeaders = {};
    export type ResponseBody = Announcement;
  }

  /**
   * @description Get a specific announcement by its ID.
   * @tags Announcements
   * @name GetAnnouncementHandler
   * @summary Get Announcement by ID
   * @request GET:/superadmin/announcements/{id}
   * @secure
   * @response `200` `Announcement` Announcement details
   * @response `404` `void` Announcement not found
   */
  export namespace GetAnnouncementHandler {
    export type RequestParams = {
      /**
       * Announcement UUID
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = Announcement;
  }

  /**
   * @description Delete an announcement by its ID.
   * @tags Announcements
   * @name DeleteAnnouncementHandler
   * @summary Delete Announcement
   * @request DELETE:/superadmin/announcements/{id}
   * @secure
   * @response `204` `void` Announcement deleted successfully
   * @response `404` `void` Announcement not found
   * @response `500` `void` Server error
   */
  export namespace DeleteAnnouncementHandler {
    export type RequestParams = {
      /**
       * Announcement UUID
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Update an existing announcement by its ID.
   * @tags Announcements
   * @name UpdateAnnouncementHandler
   * @summary Update Announcement
   * @request PATCH:/superadmin/announcements/{id}
   * @secure
   * @response `200` `Announcement` Announcement updated successfully
   * @response `400` `void` Invalid request
   * @response `404` `void` Announcement not found
   * @response `500` `void` Server error
   */
  export namespace UpdateAnnouncementHandler {
    export type RequestParams = {
      /**
       * Announcement UUID
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAnnouncementRequest;
    export type RequestHeaders = {};
    export type ResponseBody = Announcement;
  }

  /**
   * No description
   * @tags Audit Trails
   * @name GetAuditTrailsHandler
   * @request GET:/superadmin/audit_trails
   * @secure
   * @response `200` `GetAuditTrailsListResponse` List of audit trails
   * @response `500` `void` Something went wrong :(
   */
  export namespace GetAuditTrailsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      admin_email?: string;
      source?: AuditTrailSource;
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
      /** @format date-time */
      start_date?: string;
      /** @format date-time */
      end_date?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetAuditTrailsListResponse;
  }

  /**
   * No description
   * @tags Audit Trails
   * @name CreateAuditTrailHandler
   * @request POST:/superadmin/audit_trails
   * @secure
   * @response `201` `AuditTrailItem` Audit trail created successfully
   */
  export namespace CreateAuditTrailHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreateAuditTrailRequest;
    export type RequestHeaders = {};
    export type ResponseBody = AuditTrailItem;
  }

  /**
   * No description
   * @tags Audit Trails
   * @name GetAuditFilesHandler
   * @request GET:/superadmin/audit_trails/files/{business_id}
   * @secure
   * @response `200` `(AuditFileResponse)[]` List of audit files for the business
   */
  export namespace GetAuditFilesHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = AuditFileResponse[];
  }

  /**
   * No description
   * @tags Audit Trails
   * @name PatchAuditTrailHandler
   * @request PATCH:/superadmin/audit_trails/{id}
   * @secure
   * @response `200` `AuditTrailItem` Audit trail remarks updated successfully
   */
  export namespace PatchAuditTrailHandler {
    export type RequestParams = {
      /**
       * Audit trail id
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchAuditTrailRequest;
    export type RequestHeaders = {};
    export type ResponseBody = AuditTrailItem;
  }

  /**
   * No description
   * @tags Business Category
   * @name GetBusinessCategoryHandler
   * @request GET:/superadmin/business_category/{business_id}
   * @secure
   * @response `200` `BusinessCategoryResponse` Get business category information
   */
  export namespace GetBusinessCategoryHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessCategoryResponse;
  }

  /**
   * No description
   * @tags Business Category
   * @name PatchBusinessCategoryHandler
   * @request PATCH:/superadmin/business_category/{business_id}
   * @secure
   * @response `200` `BusinessCategoryResponse` Business category updated successfully
   */
  export namespace PatchBusinessCategoryHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBusinessCategoryRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessCategoryResponse;
  }

  /**
   * No description
   * @tags Business Category
   * @name PatchApprovalStatusHandler
   * @request PATCH:/superadmin/business_category/{business_id}/approval_status
   * @secure
   * @response `200` `BusinessCategoryResponse` Business category approval status updated successfully
   */
  export namespace PatchApprovalStatusHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchApprovalStatusRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessCategoryResponse;
  }

  /**
   * No description
   * @tags Business Category
   * @name PatchMonitoringStatusHandler
   * @request PATCH:/superadmin/business_category/{business_id}/monitoring_status
   * @secure
   * @response `200` `BusinessCategoryResponse` Business category monitoring status updated successfully
   */
  export namespace PatchMonitoringStatusHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchMonitoringStatusRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessCategoryResponse;
  }

  /**
   * No description
   * @tags Business Category
   * @name PatchRiskCategoryHandler
   * @request PATCH:/superadmin/business_category/{business_id}/risk_category
   * @secure
   * @response `200` `BusinessCategoryResponse` Business category risk assessment updated successfully
   */
  export namespace PatchRiskCategoryHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchRiskCategoryRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessCategoryResponse;
  }

  /**
   * No description
   * @tags Business Deboarding
   * @name GetBusinessDeboardingHandler
   * @request GET:/superadmin/business_deboarding/{business_id}
   * @secure
   * @response `200` `BusinessDeboardingResponse` Get business deboarding info
   */
  export namespace GetBusinessDeboardingHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessDeboardingResponse;
  }

  /**
   * No description
   * @tags Business Deboarding
   * @name PatchBusinessDeboardingHandler
   * @request PATCH:/superadmin/business_deboarding/{business_id}
   * @secure
   * @response `200` `BusinessDeboardingResponse` Upsert business deboarding info
   */
  export namespace PatchBusinessDeboardingHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBusinessDeboardingRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessDeboardingResponse;
  }

  /**
   * No description
   * @tags Business Monitoring
   * @name GetBusinessMonitoringHandler
   * @request GET:/superadmin/business_monitoring/{business_id}
   * @secure
   * @response `200` `BusinessMonitoringResponse` Get business monitoring info
   */
  export namespace GetBusinessMonitoringHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessMonitoringResponse;
  }

  /**
   * No description
   * @tags Business Monitoring
   * @name PatchBusinessMonitoringHandler
   * @request PATCH:/superadmin/business_monitoring/{business_id}
   * @secure
   * @response `200` `BusinessMonitoringResponse` Upsert business monitoring info
   */
  export namespace PatchBusinessMonitoringHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBusinessMonitoringRequest;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessMonitoringResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name ListBusinessVerificationRecords
   * @request GET:/superadmin/businesses/verifications
   * @secure
   * @response `200` `ListBusinessVerificationFormRecordsResponse` Business verification records retrieved
   */
  export namespace ListBusinessVerificationRecords {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListBusinessVerificationRecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListBusinessVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name ListAdditionalVerificationRecords
   * @request GET:/superadmin/businesses/verifications/additional
   * @secure
   * @response `200` `ListAdditionalVerificationFormRecordsResponse` Additional verification records retrieved
   */
  export namespace ListAdditionalVerificationRecords {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListAdditionalVerificationRecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListAdditionalVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name ListBankVerificationRecords
   * @request GET:/superadmin/businesses/verifications/bank
   * @secure
   * @response `200` `ListBankVerificationFormRecordsResponse` Bank verification records retrieved
   */
  export namespace ListBankVerificationRecords {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListBankVerificationRecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListBankVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name ListPayoutComplianceVerificationRecords
   * @request GET:/superadmin/businesses/verifications/payout-compliance
   * @secure
   * @response `200` `ListPayoutComplianceVerificationFormRecordsResponse` Payout compliance verification records retrieved
   */
  export namespace ListPayoutComplianceVerificationRecords {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListPayoutComplianceVerificationRecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      ListPayoutComplianceVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListBusinessVerificationV2Records
   * @request GET:/superadmin/businesses/verifications/v2
   * @secure
   * @response `200` `ListBusinessVerificationV2FormRecordsResponse` Business verification v2 records retrieved
   */
  export namespace ListBusinessVerificationV2Records {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListBusinessVerificationV2RecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListBusinessVerificationV2FormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListBankVerificationV2Records
   * @request GET:/superadmin/businesses/verifications/v2/bank
   * @secure
   * @response `200` `ListBankVerificationV2FormRecordsResponse` Bank verification v2 records retrieved
   */
  export namespace ListBankVerificationV2Records {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListBankVerificationV2RecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListBankVerificationV2FormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListCustomVerificationFormsHandler
   * @request GET:/superadmin/businesses/verifications/v2/custom-form
   * @secure
   * @response `200` `ListCustomVerificationFormRecordsResponse` Custom verification forms retrieved
   */
  export namespace ListCustomVerificationFormsHandler {
    export type RequestParams = {};
    export type RequestQuery = {
      /** Optional business id filter */
      business_id?: string;
      /** Optional status filter */
      status?: CustomVerificationStatus;
      /**
       * Page number (default: 0)
       * @min 0
       */
      page_number?: number;
      /**
       * Page size (default: 10)
       * @min 0
       */
      page_size?: number;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListCustomVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListPayoutComplianceVerificationV2Records
   * @request GET:/superadmin/businesses/verifications/v2/payout-compliance
   * @secure
   * @response `200` `ListPayoutComplianceVerificationV2FormRecordsResponse` Payout compliance verification v2 records retrieved
   */
  export namespace ListPayoutComplianceVerificationV2Records {
    export type RequestParams = {};
    export type RequestQuery = {
      business_id?: string;
      status?: ListPayoutComplianceVerificationV2RecordsParams1StatusEnum;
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
      latest?: boolean;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      ListPayoutComplianceVerificationV2FormRecordsResponse;
  }

  /**
   * No description
   * @tags Businesses
   * @name GetBusinessSuperadminHandler
   * @request GET:/superadmin/businesses/{business_id}
   * @secure
   * @response `200` `GetBusinessResponse` Get Business Details
   */
  export namespace GetBusinessSuperadminHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetBusinessResponse;
  }

  /**
   * No description
   * @tags Businesses
   * @name UpdateBusiness
   * @request PATCH:/superadmin/businesses/{business_id}
   * @secure
   * @response `200` `GetBusinessResponse` Business Live Mode Updated
   */
  export namespace UpdateBusiness {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBusinessRequest;
    export type RequestHeaders = {};
    export type ResponseBody = GetBusinessResponse;
  }

  /**
   * No description
   * @tags Businesses
   * @name GetBusinessRatelimitGroup
   * @request GET:/superadmin/businesses/{business_id}/rate-limit-group
   * @secure
   * @response `200` `GetRateLimitGroupResponse` Get Business rate limit group
   */
  export namespace GetBusinessRatelimitGroup {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetRateLimitGroupResponse;
  }

  /**
   * No description
   * @tags Businesses
   * @name UpdateBusinessRatelimitGroup
   * @request PATCH:/superadmin/businesses/{business_id}/rate-limit-group
   * @secure
   * @response `200` `GetRateLimitGroupResponse` Update Business rate limit group
   */
  export namespace UpdateBusinessRatelimitGroup {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchBusinessRateLimitGroup;
    export type RequestHeaders = {};
    export type ResponseBody = GetRateLimitGroupResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name GetBusinessVerificationRecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications
   * @secure
   * @response `200` `SuperAdminBusinessVerificationRecordResponse` Business verification records retrieved
   */
  export namespace GetBusinessVerificationRecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminBusinessVerificationRecordResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name GetAdditionalBusinessVerificationRecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/additional
   * @secure
   * @response `200` `SuperAdminBusinessVerificationRecordResponse` Additional business verification records retrieved
   * @response `404` `void` No additional records found
   */
  export namespace GetAdditionalBusinessVerificationRecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminBusinessVerificationRecordResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name UpdateAdditionalBusinessVerificationRecord
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/additional/{record_id}
   * @secure
   * @response `200` `void` Additional business verification record updated
   * @response `404` `void` Additional verification record not found
   */
  export namespace UpdateAdditionalBusinessVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Additional verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateAdditionalBusinessVerificationRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UploadExtraDocsToAdditionalVerificationRecord
   * @request PUT:/superadmin/businesses/{business_id}/verifications/additional/{record_id}/extra-docs
   * @secure
   * @response `200` `void` Additional verification record updated
   * @response `404` `void` Additional verification record not found
   */
  export namespace UploadExtraDocsToAdditionalVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Additional verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name GetBankVerificationRecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/bank
   * @secure
   * @response `200` `SuperAdminBankVerificationRecordResponse` Bank verification record retrieved
   * @response `404` `void` Bank verification record not found
   */
  export namespace GetBankVerificationRecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminBankVerificationRecordResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name UpdateBankVerificationRecord
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/bank/{record_id}
   * @secure
   * @response `200` `void` Bank verification record updated
   * @response `404` `void` Bank verification record not found
   */
  export namespace UpdateBankVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Bank verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBankVerificationRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UploadExtraDocsToBankVerificationRecord
   * @request PUT:/superadmin/businesses/{business_id}/verifications/bank/{record_id}/extra-docs
   * @secure
   * @response `200` `void` Bank verification record updated
   * @response `404` `void` Bank verification record not found
   */
  export namespace UploadExtraDocsToBankVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Bank verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name GetPayoutComplianceVerificationRecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/payout-compliance
   * @secure
   * @response `200` `SuperAdminPayoutComplianceVerificationRecordResponse` Payout compliance verification record retrieved
   * @response `404` `void` Payout compliance verification record not found
   */
  export namespace GetPayoutComplianceVerificationRecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      SuperAdminPayoutComplianceVerificationRecordResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name UpdatePayoutComplianceVerificationRecord
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/payout-compliance/{record_id}
   * @secure
   * @response `200` `void` Payout compliance verification record updated
   * @response `404` `void` Payout compliance verification record not found
   */
  export namespace UpdatePayoutComplianceVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Payout compliance verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePayoutComplianceVerificationRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UploadExtraDocsToPayoutComplianceVerificationRecord
   * @request PUT:/superadmin/businesses/{business_id}/verifications/payout-compliance/{record_id}/extra-docs
   * @secure
   * @response `200` `void` Payout compliance verification record updated
   * @response `404` `void` Payout compliance verification record not found
   */
  export namespace UploadExtraDocsToPayoutComplianceVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Payout compliance verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Note: To update business verification v2 records, use the V1 endpoints: - For status/remarks/notes updates: PATCH `/superadmin/businesses/{business_id}/verifications/{record_id}` - For extra documents: PUT `/superadmin/businesses/{business_id}/verifications/{record_id}/extra-docs`
   * @tags Verifications v2
   * @name GetBusinessVerificationV2RecordHandler
   * @summary Get Business Verification v2
   * @request GET:/superadmin/businesses/{business_id}/verifications/v2
   * @secure
   * @response `200` `SuperAdminBusinessVerificationV2RecordResponse` Business verification v2 record retrieved
   */
  export namespace GetBusinessVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminBusinessVerificationV2RecordResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name GetBankVerificationV2RecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/v2/bank
   * @secure
   * @response `200` `SuperAdminBankVerificationV2RecordResponse` Bank verification v2 record retrieved
   */
  export namespace GetBankVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminBankVerificationV2RecordResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name UpdateBankVerificationV2RecordHandler
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/v2/bank/{record_id}
   * @secure
   * @response `200` `void` Bank verification v2 record updated
   * @response `404` `void` Bank verification record not found
   */
  export namespace UpdateBankVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /**
       * Bank verification record ID
       * @format uuid
       */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBankVerificationV2Request;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListBusinessCustomVerificationFormsHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/v2/custom-form
   * @secure
   * @response `200` `ListCustomVerificationFormRecordsResponse` Business custom verification forms retrieved
   */
  export namespace ListBusinessCustomVerificationFormsHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {
      /** Optional status filter */
      status?: CustomVerificationStatus;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListCustomVerificationFormRecordsResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name CreateCustomVerificationFormHandler
   * @request POST:/superadmin/businesses/{business_id}/verifications/v2/custom-form
   * @secure
   * @response `201` `void` Custom verification form created
   */
  export namespace CreateCustomVerificationFormHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreateCustomVerificationFormRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name UpdateCustomVerificationFormStatusHandler
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/v2/custom-form/{id}
   * @secure
   * @response `200` `void` Custom verification form updated
   */
  export namespace UpdateCustomVerificationFormStatusHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
      /**
       * Form id
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCustomVerificationFormStatusRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name UpdateCustomVerificationFormExtraDocsHandler
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/v2/custom-form/{id}/extra-docs
   * @secure
   * @response `200` `void` Custom verification form extra docs updated
   */
  export namespace UpdateCustomVerificationFormExtraDocsHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
      /**
       * Form id
       * @format uuid
       */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateCustomVerificationFormExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name GetBusinessOwnerKycVerificationFormsHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/v2/kyc-identity
   * @secure
   * @response `200` `BusinessOwnerKycFormResponse` Business custom verification forms retrieved
   */
  export namespace GetBusinessOwnerKycVerificationFormsHandler {
    export type RequestParams = {
      /** Business id */
      businessId: string;
    };
    export type RequestQuery = {
      /** @min 0 */
      page_number?: number | null;
      /** @min 0 */
      page_size?: number | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = BusinessOwnerKycFormResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name GetPayoutComplianceVerificationV2RecordHandler
   * @request GET:/superadmin/businesses/{business_id}/verifications/v2/payout-compliance
   * @secure
   * @response `200` `SuperAdminPayoutComplianceVerificationV2RecordResponse` Payout compliance verification v2 record retrieved
   */
  export namespace GetPayoutComplianceVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody =
      SuperAdminPayoutComplianceVerificationV2RecordResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name UpdatePayoutComplianceVerificationV2RecordHandler
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/v2/payout-compliance/{record_id}
   * @secure
   * @response `200` `void` Payout compliance verification v2 record updated
   * @response `404` `void` Payout compliance verification record not found
   */
  export namespace UpdatePayoutComplianceVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /**
       * Payout compliance verification record ID
       * @format uuid
       */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePayoutComplianceVerificationV2Request;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name UpdateBusinessVerificationV2RecordHandler
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/v2/{record_id}
   * @secure
   * @response `200` `void` Business verification v2 record updated
   * @response `404` `void` Verification record not found
   */
  export namespace UpdateBusinessVerificationV2RecordHandler {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /**
       * Verification record ID
       * @format uuid
       */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBusinessVerificationV2Request;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UpdateBusinessVerificationRecord
   * @request PATCH:/superadmin/businesses/{business_id}/verifications/{record_id}
   * @secure
   * @response `200` `void` Business verification record updated
   * @response `404` `void` Verification record not found
   */
  export namespace UpdateBusinessVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateBusinessVerificationRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UploadExtraDocsToBusinessVerificationRecord
   * @request PUT:/superadmin/businesses/{business_id}/verifications/{record_id}/extra-docs
   * @secure
   * @response `200` `void` Business verification record updated
   * @response `404` `void` Verification record not found
   */
  export namespace UploadExtraDocsToBusinessVerificationRecord {
    export type RequestParams = {
      /** Business ID */
      businessId: string;
      /** Verification record ID */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Partners
   * @name ListPartners
   * @request GET:/superadmin/partners
   * @secure
   * @response `200` `ListPartnersResponse` List partners
   */
  export namespace ListPartners {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @format int64 */
      page_size?: number | null;
      /** @format int64 */
      page_number?: number | null;
      status?: boolean | null;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListPartnersResponse;
  }

  /**
   * No description
   * @tags Partners
   * @name CreatePartner
   * @request POST:/superadmin/partners
   * @secure
   * @response `200` `CreatePartnerResponse` Partner created
   */
  export namespace CreatePartner {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = CreatePartnerRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreatePartnerResponse;
  }

  /**
   * No description
   * @tags Partners
   * @name GetPartner
   * @request GET:/superadmin/partners/{id}
   * @secure
   * @response `200` `GetPartnerResponse` Get partner
   * @response `404` `void` Partner not found
   */
  export namespace GetPartner {
    export type RequestParams = {
      /** Partner ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetPartnerResponse;
  }

  /**
   * No description
   * @tags Partners
   * @name UpdatePartner
   * @request PATCH:/superadmin/partners/{id}
   * @secure
   * @response `200` `void` Partner updated
   * @response `404` `void` Partner not found
   */
  export namespace UpdatePartner {
    export type RequestParams = {
      /** Partner ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdatePartnerRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Partners
   * @name ListPartnerApiKeys
   * @request GET:/superadmin/partners/{id}/api-keys
   * @secure
   * @response `200` `ListPartnerApiKeysResponse` List partner API keys
   */
  export namespace ListPartnerApiKeys {
    export type RequestParams = {
      /** Partner ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListPartnerApiKeysResponse;
  }

  /**
   * No description
   * @tags Partners
   * @name CreatePartnerApiKey
   * @request POST:/superadmin/partners/{id}/api-keys
   * @secure
   * @response `200` `CreatePartnerApiKeyResponse` Partner API key created
   * @response `404` `void` Partner not found
   * @response `409` `void` Partner already has an active API key
   */
  export namespace CreatePartnerApiKey {
    export type RequestParams = {
      /** Partner ID */
      id: string;
    };
    export type RequestQuery = {};
    export type RequestBody = CreatePartnerApiKeyRequest;
    export type RequestHeaders = {};
    export type ResponseBody = CreatePartnerApiKeyResponse;
  }

  /**
   * No description
   * @tags Partners
   * @name DeletePartnerApiKey
   * @request DELETE:/superadmin/partners/{id}/api-keys/{api_key_id}
   * @secure
   * @response `200` `void` Partner API key deleted
   * @response `404` `void` API key not found
   */
  export namespace DeletePartnerApiKey {
    export type RequestParams = {
      /** Partner ID */
      id: string;
      /** API Key ID (prefix) */
      apiKeyId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * @description Create a presigned url to upload a private file. These files won't be available to the public and will need authorization to be viewed.
   * @tags Files
   * @name CreatePrivateFileHandler
   * @summary Create Private File
   * @request POST:/superadmin/private-files
   * @secure
   * @response `201` `PrivateFileResponse` Private file created successfully
   * @response `500` `void` Server error
   */
  export namespace CreatePrivateFileHandler {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = PrivateFileResponse;
  }

  /**
   * No description
   * @tags Files
   * @name GetPrivateFile
   * @request GET:/superadmin/private-files/{uuid}
   * @secure
   * @response `200` `GetPrivateFileResponse` Get private file url
   */
  export namespace GetPrivateFile {
    export type RequestParams = {
      /**
       * File UUID
       * @format uuid
       */
      uuid: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetPrivateFileResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name ListKycVerificationV2Records
   * @request GET:/superadmin/users/v2/verification
   * @secure
   * @response `200` `ListKycVerificationV2Response` List of KYC verification v2 records
   * @response `500` `void` Internal server error
   */
  export namespace ListKycVerificationV2Records {
    export type RequestParams = {};
    export type RequestQuery = {
      /** @format int32 */
      page_size?: number | null;
      /** @format int32 */
      page_number?: number | null;
      status?: null | IdentityVerificationStatus;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListKycVerificationV2Response;
  }

  /**
   * No description
   * @tags Verifications
   * @name ListUserVerificationRecords
   * @request GET:/superadmin/users/verification
   * @secure
   * @response `200` `void` List of user verification records (CSV)
   */
  export namespace ListUserVerificationRecords {
    export type RequestParams = {};
    export type RequestQuery = {
      full_name?: string;
      username?: string;
      status?: ListUserVerificationRecordsParams1StatusEnum;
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
      latest?: boolean;
      format?: string;
      /** @format date-time */
      start?: string;
      /** @format date-time */
      end?: string;
    };
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Businesses
   * @name GetBusinessesOfUserHandler
   * @request GET:/superadmin/users/{username}/businesses
   * @secure
   * @response `200` `(GetBusinessItem)[]` List of businesses for this user
   */
  export namespace GetBusinessesOfUserHandler {
    export type RequestParams = {
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = GetBusinessItem[];
  }

  /**
   * No description
   * @tags Users
   * @name UpdateUserLoginAccess
   * @request PATCH:/superadmin/users/{username}/login-access
   * @secure
   * @response `200` `void` Login access updated
   * @response `404` `void` User not found
   */
  export namespace UpdateUserLoginAccess {
    export type RequestParams = {
      /** Username (same as email) */
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchUserLoginAccessRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Users
   * @name GetUserProfile
   * @request GET:/superadmin/users/{username}/profile
   * @secure
   * @response `200` `UserProfileResponse`
   */
  export namespace GetUserProfile {
    export type RequestParams = {
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = UserProfileResponse;
  }

  /**
   * No description
   * @tags Verifications v2
   * @name GetKycVerificationV2RecordHandler
   * @request GET:/superadmin/users/{username}/v2/verification
   * @secure
   * @response `200` `SuperAdminKycVerificationV2Record` KYC verification v2 record for user
   * @response `404` `void` User not found
   * @response `500` `void` Internal server error
   */
  export namespace GetKycVerificationV2RecordHandler {
    export type RequestParams = {
      /** User email */
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminKycVerificationV2Record;
  }

  /**
   * No description
   * @tags Verifications
   * @name GetIdentityVerificationRecordHandler
   * @request GET:/superadmin/users/{username}/verification
   * @secure
   * @response `200` `SuperAdminIdentityVerificationRecord`
   */
  export namespace GetIdentityVerificationRecordHandler {
    export type RequestParams = {
      /** username */
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = SuperAdminIdentityVerificationRecord;
  }

  /**
   * No description
   * @tags Users
   * @name GetUserIdentityVerificationStatus
   * @request GET:/superadmin/users/{username}/verification/status
   * @secure
   * @response `200` `IdentityVerificationStatusResponse`
   */
  export namespace GetUserIdentityVerificationStatus {
    export type RequestParams = {
      /** Username (same as email) */
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = IdentityVerificationStatusResponse;
  }

  /**
   * No description
   * @tags Users
   * @name UpdateUserIdentityVerificationStatus
   * @request PATCH:/superadmin/users/{username}/verification/status
   * @secure
   * @response `200` `IdentityVerificationStatusResponse`
   */
  export namespace UpdateUserIdentityVerificationStatus {
    export type RequestParams = {
      /** Username (same as email) */
      username: string;
    };
    export type RequestQuery = {};
    export type RequestBody = PatchIdentityVerificationStatus;
    export type RequestHeaders = {};
    export type ResponseBody = IdentityVerificationStatusResponse;
  }

  /**
   * No description
   * @tags Verifications
   * @name UpdateIdentityVerificationHandler
   * @request PATCH:/superadmin/users/{username}/verification/{record_id}
   * @secure
   * @response `200` `void` Successfully Updated Identity Verification Record
   */
  export namespace UpdateIdentityVerificationHandler {
    export type RequestParams = {
      /** username */
      username: string;
      /**
       * Record ID
       * @format uuid
       */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UpdateIdentityVerificationRemarks;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }

  /**
   * No description
   * @tags Verifications
   * @name UploadExtraDocsToIdentityVerificationRecord
   * @request PUT:/superadmin/users/{username}/verification/{record_id}/extra-docs
   * @secure
   * @response `200` `void` Successfully added identity verification extra docs to record
   */
  export namespace UploadExtraDocsToIdentityVerificationRecord {
    export type RequestParams = {
      /** username */
      username: string;
      /**
       * Record ID
       * @format uuid
       */
      recordId: string;
    };
    export type RequestQuery = {};
    export type RequestBody = UploadExtraDocsRequest;
    export type RequestHeaders = {};
    export type ResponseBody = void;
  }
}
