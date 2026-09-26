import React, { Component } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createMaterialBottomTabNavigator } from "@react-navigation/material-bottom-tabs";
import AppContext from "../context/AppContext";
import { fetchAccount } from "../services/ApiServices";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Login from "../Screen/Auth/Login";
import Otp from "../Screen/Auth/Otp";
import BookingRequestList from "../Screen/dashboard/BookingReqList";
import DriverOnlineReg from "../Screen/Auth/DriverOnlineReg";
import DriverWaitCustomer from "../Screen/Driver-customer-connect/DriverWaitCustomer";
import RideLiveLocation from "../Screen/Driver-customer-connect/RideLiveLocation";
import AfterRideComplete from "../Screen/Driver-customer-connect/AfterRideComplete";
import DriverReview from "../Screen/Driver-customer-connect/DriverReview";
import DrawerNavigator from "../Navigation/Drawer/DrawerNavigator";
import UpcomingBookingDetails from "../Screen/dashboard/UpcomingBookingDetails";
import BookingDetails from "../Screen/dashboard/BookingDetails";
import DashbordDetails from "../Screen/dashboard/DashbordDetails";
import Pickuppoint from "../Screen/dashboard/Pickuppoint";
import DrivingLicense from "../Screen/driverInfo/DrivingLicense";
import SelfieWithId from "../Screen/driverInfo/SelfieWithId";
import VehicleInfo, { VehicleInfo1 } from "../Screen/driverInfo/VehicleInfo";
import RegistrationCertificate from "../Screen/driverInfo/RegistrationCertificate";
import Refferal from "../Screen/driverInfo/Refferal";
import BasicInfo from "../Screen/driverInfo/BasicInfo";
import DriverSetting from "../Screen/DriverRule/DriverSetting";
import DriverRulesTerms from "../Screen/DriverRule/DriverRulesTerms";
import AppVersion from "../Screen/DriverRule/AppVersion";
import DriverTermsConditions from "../Screen/DriverRule/DriverTermsConditions";
import DriverRulesTermLicense from "../Screen/DriverRule/DriverRulesTermLicense";
import DriverRulesTermPrivacyPolicy from "../Screen/DriverRule/DriverRulesTermPrivacyPolicy";
import DriverProfile from "../Screen/driverInfo/DriverProfile";
import DriverPayment from "../Screen/paymentPage/DriverPayment";
import VerificationPending from "../Screen/driverInfo/VerificationPending";
import DriverVehicleAdd from "../Screen/driverInfo/DriverVehicleAdd";
import DashboardOffline from "../Screen/dashboard/DashboardOffline";
import { useContext } from "react";
import Reg_Otp from "../Screen/Auth/reg_Otp";
import AddReg from "../Screen/driverInfo/AddReg";
import EditVehicle from "../Screen/driverInfo/EditVehicle";
import EditVehicleReg from "../Screen/driverInfo/EditVehicleReg";
import { readAsyncData } from "../utils/Util";
import BasicInfoNew from "../Screen/driverInfo/BasicInfoNew";

// import BasicInfo from "../Screen/driverInfo/BasicInfo";

const Tab = createMaterialBottomTabNavigator();
const Stack = createStackNavigator();
const LoginStack = () => {
  const context = useContext(AppContext);
  return (
    <Stack.Navigator
      initialRouteName={
        context.step > 0 && context.step < 6 ? "DriverOnlineReg" : "Login"
      }
    >
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="Login"
        component={Login}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="DriverOnlineReg"
        component={DriverOnlineReg}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="OtpReg"
        component={Otp}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="Reg_Otp"
        component={Reg_Otp}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="BasicInfo"
        component={BasicInfo}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="BasicInfoNew"
        component={BasicInfoNew}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="DrivingLicense"
        component={DrivingLicense}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="SelfieWithId"
        component={SelfieWithId}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="VehicleInfo"
        component={VehicleInfo}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="RegistrationCertificate"
        component={RegistrationCertificate}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="Refferal"
        component={Refferal}
      />
      <Stack.Screen
        options={{ title: "", headerShown: false }}
        name="VerificationPending"
        component={VerificationPending}
      />

      {/* <Stack.Screen options={{title: "",headerShown: false, }} name="DashboardOffline"component={DashboardOffline} /> */}
    </Stack.Navigator>
  );
};

//

const VyaparStack = () => (
  <Stack.Navigator
    initialRouteName="Drawer"
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen name="Drawer" component={DrawerNavigator} />
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="DriverVehicleAdd"
      component={DriverVehicleAdd}
    />
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="DriverProfile"
      component={DriverProfile}
    />
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="Setting"
      component={DriverSetting}
    />
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="AddReg"
      component={AddReg}
    />
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="EditVehicleReg"
      component={EditVehicleReg}
    />

    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="EditVehicle"
      component={EditVehicle}
    />
  </Stack.Navigator>
);

const Offline = () => (
  <Stack.Navigator
    initialRouteName="DashboardOffline"
    screenOptions={{
      headerShown: false,
    }}
  >
    <Stack.Screen
      options={{ title: "", headerShown: false }}
      name="DashboardOffline"
      component={DashboardOffline}
    />
  </Stack.Navigator>
);

export default class Navigation extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isLoading: true,
      userdata: undefined,
      isLoggedin: false,
      userdata: undefined,
    };
  }
  static contextType = AppContext;

  async componentDidMount() {
    let user_data = await AsyncStorage.getItem("user_data");
    if (user_data !== null || user_data !== undefined) {
      user_data = JSON.parse(user_data);
    }
    const token = JSON.parse(await AsyncStorage.getItem("token"));


    
    this.context.setUserData(user_data)
    this.context.setToken(token)
    console.log('this.context.token navigator ==> ', this.context.token);
    this.setState({isLoading: false})
  }

  render() {
    if(this.state.isLoading){
      return null
    }
    return (
      <NavigationContainer>
        {this.context.userData === null ? (
          <LoginStack />
        ) : this.context.userData?.online == "1" ? (
          <VyaparStack />
        ) : (
          <Offline />
        )}
      </NavigationContainer>
    );
  }
}
