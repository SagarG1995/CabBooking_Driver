import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image,
  TouchableOpacity,
} from "react-native";
import React, { useState } from "react";
import ButtonCom from "./ButtonCom";
import CardProgressBar from "./CardProgressBar";
import { useTranslation } from "react-i18next";

const windowHeight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

const CustomerCard = ({ item, isOn, itemPrice }) => {
  const [show, setShow] = useState(true);
  const { t } = useTranslation();

  console.log(show, "=================props================");

  const handleCardPop = (id) => {};

  return (
    <>
      {show ? (
        <TouchableOpacity
          style={{
            backgroundColor: !isOn ? "transparent" : "#121212",
            marginLeft: 8,
            marginRight: 8,
          }}
          onPress={() => {
            console.log("pressed");
          }}
        >
          <CardProgressBar
            key={item.id}
            onCardPop={
              (ab) => console.log(ab, "....................abcdgd")
              // handleCardPop(ab)
              // console.log(ab, "....................abcdgd")
            }
            data={item}
          />
          <View
            style={[
              styles.innerList,
              !isOn ? styles.boxWithShadow : styles.boxWithShadowdark,
              {
                marginHorizontal: 1,
                marginVertical: 5,
                paddingTop: 10,
                // borderColor:"white",
                // borderWidth:0.5,
                backgroundColor: !isOn ? "white" : "#272c32",
              },
            ]}
          >
            <View style={{ width: "23%", alignItems: "center" }}>
              <Image style={styles.image} source={item.image} />
            </View>
            <View style={{ width: "75%", paddingLeft: 6 }}>
              <View style={styles.titleSection}>
                <Text
                  numberOfLines={1}
                  style={!isOn ? styles.titleName : styles.titleNamedark}
                >
                  {t("Pick up Location :")} <Text>{item.pickup_location}</Text>
                </Text>
                {/* <Text
                  style={
                    !isOn ? styles.priceText : styles.priceTextdark
                  }
                >
                  ₹{item.price}
                </Text> */}
              </View>

              <View style={styles.titleSection}>
                <Text style={!isOn ? styles.titleName : styles.titleNamedark}>
                  {t("Drop Location :")} <Text>{item.drop_location}</Text>
                </Text>
                <Text style={!isOn ? styles.time : styles.timedark}>
                  {item.time}
                </Text>
              </View>
              <View style={[styles.titleSection]}>
                <Text
                  style={[
                    !isOn ? styles.titleName : styles.titleNamedark,
                    { marginTop: 5 },
                  ]}
                >
                  {t("Rate per km :")} <Text>₹ {itemPrice}</Text>
                </Text>
              </View>

              <View style={styles.titleSection}>
                <Text
                  style={[
                    !isOn ? styles.titleName : styles.titleNamedark,
                    { marginTop: 5 },
                  ]}
                >
                  {t("Ride Type :")} <Text>{item.ride_type}</Text>
                </Text>
                <ButtonCom
                  buttonColor='#F6FA00'
                  titleColor='black'
                  title={t("Accept")}
                  buttonStyle={{
                    height: 25,
                    width: 87,
                    borderRadius: 3,
                    marginTop: -10,
                    paddingVertical: 4,
                  }}
                  textStyle={{
                    fontSize: 12,
                    fontFamily: "Nunito700",
                  }}
                  //   onPress={handleAccept}
                />
              </View>
              <View style={[styles.titleSection]}>
                <Text style={!isOn ? styles.titleName : styles.titleNamedark}>
                  {t("Date/Time :")} <Text>{item.date_time}</Text>
                </Text>
                <ButtonCom
                  buttonColor='#E7E7E7'
                  titleColor='red'
                  title={t("Change")}
                  buttonStyle={{
                    height: 25,
                    width: 87,
                    borderRadius: 3,
                    marginTop: 4,
                    paddingVertical: 4,
                  }}
                  textStyle={{
                    fontSize: 12,
                    fontFamily: "Nunito700",
                  }}
                  onPress={() => {
                    // setIsVisible(false);
                    // sheetRef.current.open();
                    // setItem(item);
                    // setItemPrice(item?.price);
                  }}
                />
              </View>
              <View
                style={{
                  width: "100%",
                  flexDirection: "row",
                  justifyContent: "center",
                  paddingVerticle: 10,
                  marginTop: "5%",
                }}
              ></View>
            </View>
          </View>
        </TouchableOpacity>
      ) : null}
    </>
  );
};

export default CustomerCard;

const styles = StyleSheet.create({
  mapView: {
    height: windowHeight * 0.71,
    width: "100%",
  },
  innerList: {
    alignItems: "center",
    flexDirection: "row",
    backgroundColor: "white",
    width: "100%",
    shadowColor: "1px",
    borderRadius: 10,
  },
  image: {
    width: 70,
    height: 70,
    alignItems: "center",
    borderRadius: 50,
  },
  titleSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 2,
  },
  titleName: {
    fontSize: 11,
    color: "black",
    fontFamily: "Nunito600",
  },
  titleNamedark: {
    fontSize: 11,
    color: "black",
    fontFamily: "Nunito600",
  },
  Icon: {
    width: "50%",
    flexDirection: "row",
    marginRight: 85,
    justifyContent: "space-between",
  },
  bottomSection: {
    width: 265,
  },
  priceText: {
    fontSize: 15,
    color: "black",
    fontFamily: "Nunito700",
  },
  priceTextdark: {
    fontSize: 15,
    color: "white",
    fontFamily: "Nunito700",
  },
  time: {
    fontSize: 11,
    color: "black",
  },
  timedark: {
    fontSize: 11,
    color: "white",
  },
});
