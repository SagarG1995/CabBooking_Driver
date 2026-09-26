import React from "react";
// navigation.navigate("EditVehicle")

const darkColors = {
  primary: "#272c32",
  text: "white",
};

export default React.createContext({
  color: darkColors,
  dark: false,
  isLoggedin: false,
  setIsLoggedIn: () => {},
  userData: null,
  setUserData: (data) => {},
  isOnline: true,
  setIsOnline: (data) => {},
  unsetUserData: () => {},
  setBusiness: (data) => {},
  unsetBusiness: () => {},
  businessData: [],
  selectedBusiness: [],
  setSelectedBusiness: (data) => {},
  unsetSelectedBusiness: () => {},
  isOn: false,
  setIsOn: () => {},
  token: null,
  setToken: (data) => {},
  unsetToken: () => {},
  uid: null,
  setUid: () => {},
  phoneno: "",
  setPhoneno: () => {},
  registerData: null,
  setRegisterData: () => {},
  drivingLicensedata: null,
  setdrivingLicensedata: () => {},
  status: null,
  setStatus: () => {},
  tranLang: false,
  setTransLang: () => {},
  language: "",
  setLanguage: () => {},
  reftoken: null,
  setRefToken: (data) => {},
  unsetRefToken: () => {},
  waypoints: null,
  setWaypoints: (data) => {},

  /**
   * Created by - Rahul Saha
   * Created at - 09.05.23
   */

  besicInfoStatus: false,
  setBesicInfoStatus: () => {},

  drivingLicenseStatus: false,
  setDrivingLicenseStatus: () => {},

  registrationCertificateStatus: false,
  setRegistrationCertificateStatus: () => {},

  selfieWithidStatus: false,
  setSelfieWithidStatus: () => {},

  refferalStatus: false,
  setRfferalStatus: () => {},

  vehicleInfoStatus: false,
  setVehicleInfoStatus: () => {},

  step: 0,
  setStep: () => {},
  unsetStep: () => {},

  reg_phone: null,
  setReg_phone: () => {},
  unsetReg_phone: () => {},

  userCar: null,
  setUserCar: (data) => {},

  soundAlert: '',

  currentLocation: "",
  setCurrentLocation: (data) => {},

  currentLocationCoordinate :"",
  setCurrentLocationCoordinate : (data) => {},

  show:null,
  setShow:()=>{}
});
