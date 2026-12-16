export interface IBookingSearchStop {
  city_id: number;
}

export interface IBookingOutstationStop {
  address: string;
  latitude: number;
  longitude: number;
  city_name?: string;
}

export interface IBookingSearchDestination {
  latitude: number;
  longitude: number;
  city_name?: string;
}

export interface IBookingCity {
  city_id: number;
  city_name: string;
}

export interface IBookingTripAddOn {
  fleet_owner_vehicle_addon_id?: number;
  fk_addon_id?: number;
  /** Package search / searchdetail uses string ids without price. */
  add_on_id?: string | number;
  add_on_name: string;
  add_on_price?: number;
  add_on_description?: string;
}

export interface IBookingFareFee {
  fee_name: string;
  fee_value: number;
  /** 1 -> increase, 2 -> decrease */
  fee_type?: number;
  fee_type_val?: string;
}

export interface IBookingFareBreakdownAddon {
  addon_name: string;
  addon_price: number | string;
}

/** Search / searchdetail `fare_breakdown` (vehicle + package). */
export interface IBookingFareBreakdown {
  base_fare?: number;
  /** Sub-line under Base Fare, e.g. cab charges copy. */
  base_fare_title?: string;
  /** Optional context on base line, e.g. distance slab (`291.4 Km`). */
  base_fare_context?: string;
  base_fare_breakdown?: IBookingFareFee[];
  /** Supplier payout / margin copy; not shown in customer fare UI. */
  fare_description?: string;
  /** e.g. `Coupon Discount MEGA-SALE` when a coupon applies. */
  coupon_title?: string;
  total_taxes?: number;
  total_addon?: number | string;
  total_amount?: number;
  addon?: IBookingFareBreakdownAddon[];
  taxes_fees?: IBookingFareFee[];
  /** Shown under Total Savings when &gt; 0. */
  discount?: number | string;
}

export interface IBookingPaymentInfo {
  pay_amount: number;
  pay_type: number;
  /** 1 Online, 2 UPI, 3 Card, 4 Net Banking, 5 Wallet, 6 Offline — or a display name. */
  payment_method?: number | string | null;
  payment_method_name?: string | null;
  method?: number | string | null;
  method_name?: string | null;
}

export interface IBookingPackageImage {
  packages_images_id: number;
  media_url: string;
  is_primary: number;
}

export interface IBookingTripAmenity {
  fleet_owner_vehicle_amenity_id?: number;
  fk_amenity_id?: number;
  amenity_name: string;
}

/** `vehicle_images` on search / searchdetail (outstation, local, airport). */
export interface IBookingVehicleMedia {
  fleet_owner_vehicle_media_id?: number;
  image_type?: string | null;
  media_url: string;
  is_primary: number;
}

export interface IBookingSearchDetailPayload {
  booking_category_id: number;
  trip_type?: number;
  from_city_id?: number;
  to_city_id?: number;
  pickup_date: string;
  pickup_time: string;
  return_date?: string;
  drop_time?: string;
  slab_rate_id?: number;
  airport_id?: number;
  destination?: IBookingSearchDestination;
  address?: string;
  expected_extra_km?: string;
  expected_extra_hour?: string;
  stop?: IBookingSearchStop[];
  outstation_stop?: IBookingOutstationStop[];
  outstation_to_city?: IBookingOutstationStop;
  search_id: number;
  coupon_code?: string;
  addons?: number[];
}

export interface IBookingSearchDetailData {
  fleet_owner_vehicle_city_booking_category_id?: number;
  fleet_owner_id: number;
  fleet_owner_vehicle_id: number;
  fleet_owner_package_offer_id?: number;
  booking_category_id?: number;
  registration_number?: string;
  fleet_owner_name?: string;
  tax_included?: number;
  fleet_owner_status?: number;
  total_base_price: number;
  taxes_charges: number;
  package_name?: string;
  package_description?: string;
  package_duration?: string;
  vehicle_images?: IBookingVehicleMedia[];
  package_images?: IBookingPackageImage[];
  vehicle_category_id?: number;
  vehicle_category_name: string;
  model: string;
  variant: string;
  discount?: number | string;
  seating_capacity: number;
  sleeping_capacity: number;
  luggage_capacity: number;
  customer_facing_description: string;
  vehicle_status?: number;
  rating?: number | string;
  state_name?: string;
  inclusions?: string[];
  exclusions?: string[];
  amenity?: IBookingTripAmenity[];
  add_ons?: IBookingTripAddOn[] | null;
  payment_info?: IBookingPaymentInfo[];
  fare_breakdown?: IBookingFareBreakdown;
  distance?: number;
  fuel_type?: number | null;
  /** Kilometres included for local rental and airport searches. */
  included_km?: number | string | null;
  local_slab_name?: string;
  airport_name?: string;
  airport_city_id?: number;
}

export interface IBookingSaveData {
  booking_id?: number;
  booking_number?: string;
  /** HDFC payment attempt — returned when `return_url` is sent on `booking/save`. */
  order_id?: string;
  payment_url?: string;
  payment_links?: {
    web?: string;
    mobile?: string;
    iframe?: string;
  };
  order_expiry?: string | null;
  expiry?: string | null;
  amount?: number;
}

/** `booking/checkPrice` — 0 -> no price update, 1 -> price updated. */
export type BookingPriceCheckStatus = 0 | 1;

export interface IBookingCheckPriceData {
  price_check: BookingPriceCheckStatus;
  /** Latest full pay amount from check; map to save `pay_amount` via checkout helpers when `price_check` is 1. */
  updated_price: number;
}

export interface IBookingCheckoutData {
  lock_time: number;
  /** Lock row id; send to `booking/expireInventory` when the user abandons checkout. */
  inventory_lock_id?: number;
}

export interface IBookingExpireInventoryPayload {
  inventory_lock_id: number;
}

export interface IBookingReviewImage {
  review_image_id?: string;
  image_url?: string;
}

export interface IBookingReviewListItem {
  review_id?: string;
  booking_id?: string;
  customer_id?: string;
  customer_name?: string;
  review_date?: string;
  driver_rating?: number;
  cab_rating?: number;
  overall_rating?: number;
  review_comment?: string;
  vehicle_category_name?: string;
  source_city_name?: string;
  destination_city_name?: string;
  review_images?: IBookingReviewImage[];
}

export interface IBookingReviewOverviewSummary {
  average_driver_rating?: number;
  average_cab_rating?: number;
  average_overall_rating?: number;
  total_reviews?: number;
  vehicle_category_name?: string;
}

export interface IBookingReviewListData {
  overviewSummary: IBookingReviewOverviewSummary;
  reviewList: IBookingReviewListItem[];
  totalCount: number;
}

export interface IBookingSavePayload {
  booking_type: number;
  fleet_owner_vehicle_id: number;
  search_id: number;
  vehicle_category_id?: number;
  trip_type?: number;
  pickup_location: string;
  pickup_latitude: string;
  pickup_longitude: string;
  pickup_date: string;
  pickup_time: string;
  drop_date: string;
  drop_time: string;
  from_city_id?: number;
  to_city_id?: number;
  stop?: IBookingSearchStop[];
  outstation_stop?: IBookingOutstationStop[];
  outstation_to_city?: IBookingOutstationStop;
  airport_id?: number;
  slab_id?: number;
  addons?: number[];
  phone_no: string;
  email: string;
  gender?: number;
  full_name: string;
  is_billing_adress: number;
  booking_for: number;
  pay_type: number;
  pay_amount: number;
  drop_destination?: IBookingSearchDestination;
  drop_address?: string;
  coupon_code?: string;
  /** Existing booking when re-opening HDFC after an incomplete payment (`NEW`). */
  booking_id?: number;
  /** Sent with checkout save to register HDFC `return_url` (not stored on booking record). */
  return_url?: string;
}

export interface IProfileDetails {
  name: string;
  bio: string;
  phone: string;
  date_of_birth: string;
  gender: number;
  accessibility_needs: string;
  emergency_contact_no: string;
  email: string;
  address: string;
  image: string;
}

export interface IProfileUpdatePayload {
  name: string;
  bio: string;
  phone: string;
  email: string;
  date_of_birth: string;
  gender: number;
  accessibility_needs: string;
  emergency_contact_no: string;
  address: string;
  image: string;
  image_delete: number;
}

/** Profile identifier change check — 1 -> email, 2 -> phone */
export interface IProfileIdentifierPayload {
  type: 1 | 2;
  unique_identifier_id: string;
}

export interface IProfileVerifyOtpPayload extends IProfileIdentifierPayload {
  otp: string;
}

export interface IGooglePlacePrediction {
  placeId: string;
  description: string;
  mainText: string;
  secondaryText: string;
}

export interface IBookingCityListData {
  cityList: IBookingCity[];
}

export interface IBookingDetailPayload {
  booking_id: number;
}

export interface IBookingInvoicePayload {
  booking_id: number;
}

export interface IBookingInvoiceData {
  invoice_link: string;
}

export interface IBookingPaymentSchedulePayload extends IBookingSearchDetailPayload {
  pay_type: number;
  pay_amount: number;
}

export interface IBookingPaymentScheduleItem {
  payment_number: number;
  payment_date: string;
  amount: number;
  status: number;
}

export interface IBookingPaymentScheduleData {
  total_trip_fare: number;
  paid_now: number;
  amount_to_be_collected: number;
  payment_schedule: IBookingPaymentScheduleItem[];
}

export interface IBookingDetailVehicleImage {
  media_url: string;
  is_primary: boolean | number;
}

export interface IBookingDetailAmenity {
  amenity_name: string;
  fk_amenity_id: number;
  fleet_owner_vehicle_amenity_id: number;
}

export interface IBookingDetailAddon {
  booking_add_on_id: string;
  fk_add_on_id: string;
  add_on_name: string;
  quantity: number;
  unit_price: string;
  total_amount: string;
}

/** `fare_summary` on `booking/detail` — fare breakdown plus payment state. */
export interface IBookingFareSummary extends IBookingFareBreakdown {
  /** API-owned amount actually paid; rendered as "Total Paid" with no frontend math. */
  total_paid_amount?: number | string | null;
  /** 1 -> Full pay, 2 -> Part pay */
  payment_mode?: number;
  /** 1 -> Paid */
  payment_status?: number;
}

export interface IBookingDetailData {
  /** 1 -> Outstation, 2 -> Local Rental, 3 -> Airport, 4 -> Package */
  booking_category: number;
  /** Service category mirror sent by `booking/detail` (nullable for packages). */
  booking_type?: number | null;
  booking_unique_id: string;
  package_name?: string;
  package_duration?: string;
  coupon_code?: string;
  trip_type?: number;
  pickup_date: string;
  pickup_time: string;
  drop_date: string | null;
  drop_time: string | null;
  pickup_address?: string;
  pickup_location?: string;
  pickup_latitude?: string | number | null;
  pickup_longitude?: string | number | null;
  drop_address?: string;
  drop_latitude?: string | number | null;
  drop_longitude?: string | number | null;
  source_city_name?: string;
  source_state_name?: string;
  destination_city_name?: string;
  destination_state_name?: string;
  vehicle_images: IBookingDetailVehicleImage[];
  vehicle_category_name: string;
  model: string;
  variant: string;
  discount: string | number;
  seating_capacity: number;
  sleeping_capacity: number;
  luggage_capacity: number;
  customer_facing_description: string;
  vehicle_status: number;
  rating: number | string;
  amenity: IBookingDetailAmenity[];
  add_ons: IBookingDetailAddon[];
  full_name: string;
  email: string;
  phone_no: string;
  is_primary: number;
  image?: string;
  profile_image?: string;
  payment_info?: IBookingPaymentInfo[];
  fare_breakdown?: IBookingFareBreakdown;
  fare_summary?: IBookingFareSummary;
  payment_method?: number | string | null;
  payment_method_name?: string | null;
  payment_transactions?: Array<{
    method?: number | string | null;
    method_name?: string | null;
    payment_method?: number | string | null;
    payment_method_name?: string | null;
  }>;
  included_km?: number | string | null;
  local_slab_name?: string;
  airport_name?: string;
}
