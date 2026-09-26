import {
  Image,
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import {
  AntDesign,
  FontAwesome5,
  Entypo,
  Ionicons,
  FontAwesome,
  MaterialIcons,
  MaterialCommunityIcons,
  Fontisto,
} from "@expo/vector-icons";
import { useContext } from "react";
import AppContext from "../../context/AppContext";
import { useTranslation, Trans } from "react-i18next";
import { useState, useEffect } from "react";
import Configs from "../../configs/Configs";
import { removeAsyncData } from "../../utils/Util";
import { Toggle } from "../../Screen/paymentPage/Toggle";

const NavLink = ({ icon, text, screen }) => {
  const context = useContext(AppContext);
  const { isOn, setIsOn } = context;
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();

  return (
    <TouchableOpacity
      onPress={() => navigation.navigate(screen)}
      style={!isOn ? styles.navLinkItemwhite : styles.navLinkItem}
    >
      <View style={styles.navLinkLogo}>{icon}</View>
      <View>
        <Text style={!isOn ? styles.navLinkText : styles.navLinkTextdark}>
          {t(`${text}`)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const CustomDrawer = () => {
  const context = useContext(AppContext);
  const { isOn, setIsOn, userData } = context;
  const navigation = useNavigation();
  const { t, i18n } = useTranslation();

  const rate = parseInt(userData?.rating) ?? 0;

  const NAV_LINK_DATA = [
    {
      id: "1",
      icon: <FontAwesome5 name="car-alt" size={27} color="black" />,
      icondark: <FontAwesome5 name="car-alt" size={27} color="white" />,
      text: "My Vehicle",
      screen: "Confirmation",
    },
    {
      id: "2",
      icon: <MaterialIcons name="monetization-on" size={28} color="black" />,
      icondark: (
        <MaterialIcons name="monetization-on" size={28} color="white" />
      ),

      text: "My Ride History",
      screen: "DriverTransaction",
    },
    // {
    // 	id: "3",
    // 	icon: (
    // 		<MaterialCommunityIcons
    // 			name="account-question"
    // 			size={24}
    // 			color="black"
    // 		/>
    // 	),
    // 	text: "Support",
    // 	screen: "DriverSupport",
    // },
    // {
    // 	id: "4",
    // 	icon: <Ionicons name="shield-checkmark" size={24} color="black" />,
    // 	text: "Safety",
    // 	screen: "DriverSafety",
    // },

    {
      id: "5",
      icon: <FontAwesome5 name="money-check-alt" size={22} color="black" />,
      icondark: <FontAwesome5 name="money-check-alt" size={22} color="white" />,
      text: "Refer & Earn",
      screen: "DriverReferEarn",
    },
    {
      id: "6",
      icon: <AntDesign name="questioncircle" size={26} color="black" />,
      icondark: <AntDesign name="questioncircle" size={26} color="white" />,
      text: "FAQ",
      screen: "DriverFaq",
    },
    {
      id: "7",
      icon: <FontAwesome name="star-half-empty" size={30} color="black" />,
      icondark: <FontAwesome name="star-half-empty" size={30} color="white" />,

      text: "Ratings",
      screen: "DriverRating",
    },
    {
      id: "8",
      icon: <MaterialIcons name="settings" size={30} color="black" />,
      icondark: <MaterialIcons name="settings" size={30} color="white" />,
      text: "Settings",
      screen: "DriverSetting",
    },
    {
      id: "9",
      icon: <Fontisto name="wallet" size={25} color="black" />,
      icondark: <Fontisto name="wallet" size={25} color="white" />,
      text: `Wallet`,
      screen: "AddMoney",
    },
    {
      id: "10",
      icon: <Ionicons name="md-notifications-sharp" size={30} color="black" />,
      icondark: (
        <Ionicons name="md-notifications-sharp" size={30} color="white" />
      ),
      text: "Notifications",
      screen: "DriverNotification",
    },
    // {
    // 	id: "11",
    // 	icon: <Ionicons name="md-notifications-sharp" size={24} color="black" />,
    // 	text: "SelfieWithId",
    // 	screen: "SelfieWithId",
    // },
    // {
    // 	id: "12",
    // 	icon: <Ionicons name="md-notifications-sharp" size={24} color="black" />,
    // 	text: "DriverRating",
    // 	screen: "DriverRating",
    // },
    // {
    // 	id: "13",
    // 	icon: <Ionicons name="md-notifications-sharp" size={24} color="black" />,
    // 	text: "DriverRulesAndTerms",
    // 	screen: "DriverRulesAndTerms",
    // },
  ];

  // //console.log('.............context.userData.......nav......',context.userData);
  return (
    <>
      <View style={!isOn ? styles.container : styles.containerdark}>
        {/* <Toggle/> */}
        <View style={!isOn ? styles.header : styles.headerdark}>
          <TouchableOpacity
            onPress={() => navigation.navigate("DriverProfile")}
            // onPress={() => navigation.navigate("Demo")}
          >
            {context.userData?.picture == null ? (
              <Image
                source={require("../../assets/user.png")}
                resizeMode="contain"
                style={styles.logo}
              />
            ) : (
              <Image
                source={{ uri: Configs.IMG_BASE_URL + context.userData?.picture }}
                resizeMode="contain"
                style={styles.logo}
              />
            )}
          </TouchableOpacity>
          <View style={styles.greeting}>
            {/* <TouchableWithoutFeedback
							onPress={() => navigation.navigate("")}
						>
							<Text style={styles.greetingText}>Hi</Text>
						</TouchableWithoutFeedback> */}
            <TouchableWithoutFeedback
              onPress={() => navigation.navigate("DriverProfile")}
            >
              <Text style={!isOn ? styles.username : styles.usernamedark}>
                {context?.userData?.fullname}
              </Text>
            </TouchableWithoutFeedback>
            <View
              style={{
                width: "60%",
                flexDirection: "row",
                justifyContent: "space-between",
                top: 3,
              }}
            >
              <FontAwesome
                name={rate >= 1 ? "star" : "star-o"}
                size={15}
                color="#ffda08"
              />
              <FontAwesome
                name={rate >= 2 ? "star" : "star-o"}
                size={15}
                color="#ffda08"
              />
              <FontAwesome
                name={rate >= 3 ? "star" : "star-o"}
                size={15}
                color="#ffda08"
              />
              <FontAwesome
                name={rate >= 4 ? "star" : "star-o"}
                size={15}
                color="#ffda08"
              />
              <FontAwesome
                name={rate == 5 || rate >= 5 ? "star" : "star-o"}
                size={15}
                color="#ffda08"
              />
              <Text
                style={
                  !isOn
                    ? { fontSize: 11, fontWeight: 500, marginLeft: "5%" }
                    : {
                        color: "white",
                        fontSize: 11,
                        fontWeight: 500,
                        marginLeft: "5%",
                      }
                }
              >
                ({rate}.0)
              </Text>
            </View>
          </View>
          <View></View>
          {/*  */}
        </View>
        <FlatList
          data={NAV_LINK_DATA}
          renderItem={({ item }) => (
            // <NavLink
            //   icon={!isOn ? item.icon : item.icondark}
            //   // text={item.text}
            //   text={
            //     item.text == "Wallet"
            //       ? `${t(item.text)}${" "}` + `[₹${context?.userData?.wallet}]`
            //       : item.text
            //   }
            //   screen={item.screen}
            // />
            <TouchableOpacity
              onPress={() => {
                navigation.navigate(item.screen);
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  padding: 10,
                  borderBottomWidth: 1,
                  borderColor: "#E3E3E3",
                }}
              >
                <View
                  style={{
                    width: 30,
                  }}
                >
                  {!isOn ? item.icon : item.icondark}
                </View>
                <Text
                  style={{
                    marginLeft: 5,
                    fontSize: 18,
                    color: isOn ? "white" : "black"
                  }}
                >
                  {item.text == "Wallet"
                    ? `${t(item.text)}${" "}` +
                      `[₹${context?.userData?.wallet}]`
                    : item.text}
                </Text>
              </View>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          style={styles.navLinkList}
        />
        <View style={{ alignItems: "center" }}>
          <View style={styles.logOut}>
            <TouchableOpacity
              style={{
                flexDirection: "row",
                // justifyContent: "center",
                // alignItems: "center",
                // top: 10,
                opacity: 0.7,
              }}
              onPress={() => {
                context.unsetUserData();
                // removeDriverLoginData()
                // removeTokenData()
                // removeDriverData()
                removeAsyncData("user_data");
                removeAsyncData("user_id");
                removeAsyncData("refresh_token");
                removeAsyncData("token");
                removeAsyncData("step");
                context.unsetStep();
                context.unsetToken();
              }}
            >
              <View>
                <AntDesign name="logout" size={22} color="black" />
              </View>
              <Text style={{ fontSize: 17, fontFamily: "Nunito600", left: 3 }}>
                {t("Log Out")}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // fontFamily: "Nunito",
    // backgroundColor:"black"
  },
  containerdark: {
    flex: 1,
    // fontFamily: "Nunito",
    backgroundColor: "#272c32",
    // backgroundColor:"#272c32",

    // borderRightWidth:1,
    // borderRightColor:"#ffff",
    // borderRadius:10
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingVertical: "8%",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderColor: "#E8E8E8",
  },
  headerdark: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    paddingVertical: "8%",
    backgroundColor: "#272c32",
    // borderBottomWidth: 1,
    borderTopWidth: 0,
    // borderColor: "#ffff",
    // borderBottomWidth:0.5,
    borderRadius: 0,
  },
  logo: {
    width: 50,
    height: 50,
    borderRadius: 50,
  },
  greeting: {
    justifyContent: "space-between",
  },
  greetingText: {
    fontSize: 20,
    fontWeight: "500",
    color: "#232323",
    lineHeight: 27.28,
  },
  username: {
    fontSize: 18,
    fontFamily: "Nunito600",
    color: "#000000",
    width: 150,
  },
  usernamedark: {
    fontSize: 18,
    fontWeight: "500",
    color: "white",
    width: 150,
  },
  navLinkList: {
    // padding: "5%",
    // backgroundColor:"red"
  },
  navLinkItem: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    // borderColor: "#E8E8E8",
    // borderBottomWidth:0.3
    // shadowColor: "grey",
    // shadowOffset:{ width: 0, height: 2},
    // shadowOpacity: 0.29,
    // shadowRadius: 1,
    // elevation: 0.5,
  },
  navLinkItemwhite: {
    flexDirection: "row",
    alignItems: "center",
    height: 50,
    borderColor: "#E8E8E8",
    borderBottomWidth: 1,
    // marginHorizontal:5
  },
  navLinkLogo: {
    resizeMode: "contain",
    height: 30,
    width: 30,
    // marginBottom: 0,
    marginTop: 5,
    marginLeft: 10,
  },
  navLinkText: {
    height: 30,
    fontFamily: "Nunito600",
    width: "auto",
    marginHorizontal: "6%",
    fontSize: 17,
    color: "#000000",
    // marginBottom: 10,
    marginTop: 5,
  },
  navLinkTextdark: {
    height: 30,
    fontFamily: "Nunito600",
    width: "auto",
    marginHorizontal: "6%",
    fontSize: 17,
    color: "#ffff",
    // marginBottom: 10,
    marginTop: 5,
  },
  logOut: {
    width: "95%",
    height: 40,
    bottom: 35,
    borderRadius: 5,
    backgroundColor: "#F6FA00",
    alignItems: "center",
    justifyContent: "center",
    bottom: "15%",
  },
});

export default CustomDrawer;
