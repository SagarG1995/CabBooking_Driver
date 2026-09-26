import { View, Text, StyleSheet, Dimensions, Image } from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import ButtonCom from "./ButtonCom";
import CardProgressBar from "./CardProgressBar";
import { useTranslation } from "react-i18next";
import AppContext from "../context/AppContext";
import { useContext } from "react";

const windowHeight = Dimensions.get("window").height;
const windowwidth = Dimensions.get("window").width;

const DriverCard = (props) => {
  const [show, setShow] = useState(true);
  const context = useContext(AppContext);
  const { t } = useTranslation();

  // console.log('DriverCard------ ',props.data);

  const handleCardPop = (id) => { };

   const stopPlaying = async () => {
		context.soundAlert.stopAsync();
	}

  useEffect(() => {  
    stopPlaying()
  },[])

  return (
    <>
      {/* {show ? ( */}
        <View
          style={{
            marginLeft: 8,
            marginRight: 8,
            backgroundColor: "#fff",
            marginTop: 10,
            borderRadius: 10,
          }}
        >
          <CardProgressBar
            key={props.data.id}
            onCardPop={
              (ab) => {
                // setShow(ab)
                props?.eraseData()
                stopPlaying()
              }
            }
            data={props.data}
          />

          <View style={[styles.innerList, { marginHorizontal: 1 }]}>
            <View style={{ width: "23%", alignItems: "center" }}>
              <Image style={styles.image} source={props.data?.image} />
            </View>
            <View style={{ width: "75%", paddingLeft: 6 }}>
              <View style={styles.titleSection}>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  <Text>{"Driver Accepted your bid price"}</Text>
                </Text>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  {t("Price :")} <Text>{props.data?.price}</Text>
                </Text>
              </View>
              <View style={styles.titleSection}>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  {t("Pick up Location :")}{" "}
                  <Text>{props.data?.pickup_location}</Text>
                </Text>
              </View>
              <View style={styles.titleSection}>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  {t("Drop Location :")}{" "}
                  <Text>{props.data?.drop_location}</Text>
                </Text>
              </View>
              <View style={styles.titleSection}>
                <Text numberOfLines={1} style={styles.titleNamedark}>
                  {t("Name :")} <Text>{props.data?.name}</Text>
                </Text>
              </View>

              <View style={{ marginTop: 12, flexDirection: "row", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                <ButtonCom
                  buttonColor='#F6FA00'
                  titleColor='black'
                  title={t("Accept")}
                  buttonStyle={{
                    height: 25,
                    width: 87,
                    borderRadius: 3,
                    paddingVertical: 4,
                  }}
                  textStyle={{ fontSize: 10, fontFamily: "Nunito700" }}
                  onPress={() =>{ 
                    props.onAccept(props.data)
                    // props.onModify(props.data)
                    setShow(false)
                  }}
                />
                <ButtonCom
                  buttonColor='#E7E7E7'
                  titleColor='red'
                  title={t("Change")}
                  buttonStyle={{
                    height: 25,
                    width: 87,
                    borderRadius: 3,
                    marginLeft: 10,
                    paddingVertical: 4,
                  }}
                  textStyle={{ fontSize: 10, fontFamily: "Nunito700" }}
                  onPress={() =>{ 
                    props.onModify(props.data)
                    // props.onModify(props.data)
                    setShow(false)
                  }}
                />
              </View>
            </View>
          </View>
        </View>
      {/* ) : null} */}
    </>
  );
};

export default React.memo(DriverCard);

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
