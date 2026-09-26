import React from "react";
import AppContext from "./AppContext";

const darkColors = {
  primary: "#272c32",
  text: "white",
};

export default class State extends React.Component {
  constructor(props) {

    super(props);
// console.log(props.sound,"............sound.............");
    this.setIsLoggedIn = (data) => {
      this.setState(() => ({
        isLoggedin: data,
      }));
    };
    this.setUid = (data) => this.setState({ uid: data });
    this.setTransLang = (data) => this.setState({ transLang: data });

    this.setRegisterData = (data) => {
      this.setState({ registerData: data });
      //  console.log("data==========reg============",data);
    };
    this.setdrivingLicensedata = (data) => {
      this.setState({ drivingLicensedata: data });
    };

    this.setIsDark = (data) => this.setState({ dark: data });
    this.setToken = (data) => this.setState({ token: data });
    this.setIsOn = (data) => this.setState({ isOn: data });
    this.setPhoneno = (data) => {
      this.setState({ phoneno: data });
      // console.log(phoneno, "data======================");
    };
    this.setShow = (data) => this.setState({ show: data });

    this.setWaypoints = (data) => this.setState({ waypoints: data });


    this.setLanguage = (data) => this.setState({ language: data });

    this.setStatus = (data) => this.setState({ status: data });

    this.setUserData = (data) => this.setState({ userData: data });

    this.setUserCar = (data) => this.setState({ userCar: data });

    this.setReg_phone = (data) => this.setState({ reg_phone: data });

    this.unsetUserData = () => this.setState({ userData: null });

    this.unsetStep = () => this.setState({ step: null });

    this.unsetReg_phone = () => this.setState({ reg_phone: null });

    this.unsetToken = () => this.setState({ token: null });

    this.setRefToken = (data) => this.setState({ reftoken: data });

    this.unsetRefToken = () => this.setState({ reftoken: null });

    this.setBusiness = (data) => this.setState({ businessData: data });

    this.unsetBusiness = () => this.setState({ businessData: [] });

    this.setSelectedBusiness = (data) =>
      this.setState({ selectedBusiness: data });

    this.setBesicInfoStatus = (data) =>
      this.setState({ besicInfoStatus: data });
    this.setDrivingLicenseStatus = (data) =>
      this.setState({ drivingLicenseStatus: data });
    this.setRegistrationCertificateStatus = (data) =>
      this.setState({ registrationCertificateStatus: data });
    this.setSelfieWithidStatus = (data) =>
      this.setState({ selfieWithidStatus: data });
    this.setRfferalStatus = (data) => this.setState({ refferalStatus: data });
    this.setVehicleInfoStatus = (data) =>
      this.setState({ vehicleInfoStatus: data });
    this.setStep = (data) => this.setState({ step: data });

    this.unsetSelectedBusiness = () => this.setState({ selectedBusiness: [] });

    this.setCurrentLocation = (data) => this.setState({ currentLocation: data })

    this.setCurrentLocationCoordinate = (data) => this.setState({currentLocationCoordinate:data})

    this.state = {
      isLoggedin: false,
      setIsLoggedIn: () => { },
      userData: this.props.LoginData,
      setUserData: this.setUserData,
      unsetUserData: this.unsetUserData,
      unsetStep: this.unsetStep,
      reg_phone: props.reg_phone,
      setReg_phone: this.setReg_phone,
      unsetReg_phone: this.unsetReg_phone,
      setBusiness: this.setBusiness,
      unsetBusiness: this.unsetBusiness,
      businessData: [],
      selectedBusiness: {},
      setSelectedBusiness: this.setSelectedBusiness,
      unsetSelectedBusiness: this.unsetSelectedBusiness,
      userCar: null,
      setUserCar: this.setUserCar,
      colors: darkColors,
      dark: false,
      setIsDark: this.setIsDark,

      soundAlert: props.sound,

      show: true,
      setShow: this.setShow,


      isOn: false,
      setIsOn: this.setIsOn,
      isOnline: true,
      setIsOnline: this.setIsOnline,
      token: props.token,
      setToken: this.setToken,
      unsetToken: this.unsetToken,
      uid: props.user_id,
      setUid: this.setUid,
      phoneno: "",
      setPhoneno: this.setPhoneno,
      registerData: [],
      setRegisterData: this.setRegisterData,
      drivingLicensedata: [],
      setdrivingLicensedata: this.setdrivingLicensedata,
      status: {},
      setStatus: this.setStatus,
      transLang: false,
      setTransLang: this.setTransLang,
      language: "hi",
      setLanguage:this.setLanguage,

      waypoints:null,
      setWaypoints:this.setWaypoints,

      currentLocation: "",
      setCurrentLocation:this.setCurrentLocation,

      currentLocationCoordinate :"",
      setCurrentLocationCoordinate:this.setCurrentLocationCoordinate,

      besicInfoStatus: false,
      setBesicInfoStatus: this.setBesicInfoStatus,

      drivingLicenseStatus: false,
      setDrivingLicenseStatus: this.setDrivingLicenseStatus,

      registrationCertificateStatus: false,
      setRegistrationCertificateStatus: this.setRegistrationCertificateStatus,

      selfieWithidStatus: false,
      setSelfieWithidStatus: this.setSelfieWithidStatus,

      refferalStatus: false,
      setRfferalStatus: this.setRfferalStatus,

      vehicleInfoStatus: false,
      setVehicleInfoStatus: this.setVehicleInfoStatus,

      step: props.count,
      setStep: this.setStep,

      reftoken: props.reftoken,
      setRefToken: this.setRefToken,
      unsetRefToken: this.unsetRefToken,
    };
  }

  render = () => {
    return (
      <AppContext.Provider value={this.state}>
        {this.props.children}
      </AppContext.Provider>
    );
  };
}
