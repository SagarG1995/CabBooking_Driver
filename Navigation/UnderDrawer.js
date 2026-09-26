import { View, Text } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import DrawerNavigator from "./Drawer/DrawerNavigator";
import Home from "../Screen/Home";
import DriverPayment from "../Screen/paymentPage/DriverPayment";
import BookingRequestList from "../Screen/dashboard/BookingReqList";
import DriverWaitCustomer from "../Screen/Driver-customer-connect/DriverWaitCustomer";
import RideLiveLocation from "../Screen/Driver-customer-connect/RideLiveLocation";
import AfterRideComplete from "../Screen/Driver-customer-connect/AfterRideComplete";
import DriverReview from "../Screen/Driver-customer-connect/DriverReview";
import UpcomingBookingDetails from "../Screen/dashboard/UpcomingBookingDetails";
import BookingDetails from "../Screen/dashboard/BookingDetails";
import DashbordDetails from "../Screen/dashboard/DashbordDetails";
import Pickuppoint from "../Screen/dashboard/Pickuppoint";
import DriverSetting from "../Screen/DriverRule/DriverSetting";
import DriverRulesTerms from "../Screen/DriverRule/DriverRulesTermLicense";
import AppVersion from "../Screen/DriverRule/AppVersion";
import DriverTermsConditions from "../Screen/DriverRule/DriverTermsConditions";
import DriverRulesTermLicense from "../Screen/DriverRule/DriverRulesTermLicense";
import DriverRulesTermPrivacyPolicy from "../Screen/DriverRule/DriverRulesTermPrivacyPolicy";
import VerificationPending from "../Screen/driverInfo/VerificationPending";
import Earnedbonus from "../Screen/DriverRule/Earnedbonus";
import AboutUs from "../Screen/DriverRule/AboutUs";
import DriverApper from "../Screen/DriverDetails/DriverAppear";
import DashboardOffline from "../Screen/dashboard/DashboardOffline";
import DriverReferEarn from "../Screen/DriverRule/DriverReferEarn";
import DriverRulesAndTerms from "../Screen/DriverRule/DriverRulesAndTerms";
import DriverRating from "../Screen/driverInfo/DriverRating";
import SelfieWithId from "../Screen/driverInfo/SelfieWithId";
import DriverFaq from "../Screen/dashboard/DriverFaq";
import DriverSafety from "../Screen/dashboard/DriverSafety";
import DriverSupport from "../Screen/dashboard/DriverSupport";
import DriverVehicle from "../Screen/paymentPage/DriverVehicle";
import DriverTransaction from "../Screen/paymentPage/DriverTransaction";
import DriverNotification from "../Screen/paymentPage/DriverNotification";
import Confirmation from "../Screen/paymentPage/Confirmation";
import AddMoney from "../Screen/paymentPage/AddMoney";
import VehiclesTrack from "../Screen/VehiclesTrack";
import CancelTrip from "../Screen/CancelTrip";
import FinishTrip from "../Screen/FinishTrip";
import DriverServiceRules from "../Screen/DriverRule/DriverServiceRules";
const Stack = createStackNavigator();

const UnderDrawer = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="Home"
        component={Home}
      />
      {/*  */}
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverPayment"
        component={DriverPayment}
      />

      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="BookingRequestList"
        component={BookingRequestList}
      />

      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverWaitForCustomer"
        component={DriverWaitCustomer}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="VerificationPending"
        component={VerificationPending}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="Earnedbonus"
        component={Earnedbonus}
      />

      <Stack.Screen name="VehiclesTrack" component={VehiclesTrack} />
      <Stack.Screen name="CancelTrip" component={CancelTrip} />
      <Stack.Screen name="FinishTrip" component={FinishTrip} />

      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="RideLiveLocation"
        component={RideLiveLocation}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="AfterCompleteRide"
        component={AfterRideComplete}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverReview"
        component={DriverReview}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="bookingDetails"
        component={UpcomingBookingDetails}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="OfferDetails"
        component={BookingDetails}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="CustomerDetails"
        component={DashbordDetails}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="PickupPoint"
        component={Pickuppoint}
      />

      {/* <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DashboardOffline"
        component={DashboardOffline}
      /> */}

      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverSetting"
        component={DriverSetting}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverRulesTerms"
        component={DriverRulesTerms}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="AppVersion"
        component={AppVersion}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverTermsConditions"
        component={DriverTermsConditions}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverRulesTermLicense"
        component={DriverRulesTermLicense}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverServiceRules"
        component={DriverServiceRules}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverRulesTermPrivacyPolicy"
        component={DriverRulesTermPrivacyPolicy}
      />

      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverAppear"
        component={DriverApper}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="AboutUs"
        component={AboutUs}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverReferEarn"
        component={DriverReferEarn}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverRulesAndTerms"
        component={DriverRulesAndTerms}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverRating"
        component={DriverRating}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="SelfieWithId"
        component={SelfieWithId}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverFaq"
        component={DriverFaq}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverSafety"
        component={DriverSafety}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverSupport"
        component={DriverSupport}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverVehicle"
        component={DriverVehicle}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverTransaction"
        component={DriverTransaction}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="DriverNotification"
        component={DriverNotification}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="Confirmation"
        component={Confirmation}
      />
      <Stack.Screen
        options={{
          title: "",
          headerShown: false,
        }}
        name="AddMoney"
        component={AddMoney}
      />
    </Stack.Navigator>
  );
};

export default UnderDrawer;
