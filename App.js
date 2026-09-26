import React from "react";
import GlobalState from "./context/GlobalState";
import Navigation from './Navigation/AppNavigator';
import { Provider as PaperProvider } from "react-native-paper";
import AppLoading from 'expo-app-loading';
import * as Font from "expo-font";
import { NativeBaseProvider } from "native-base";
import { I18nextProvider, t } from 'react-i18next';
import { Audio, INTERRUPTION_MODE_ANDROID_DO_NOT_MIX } from 'expo-av';

import i18n from './i18n';
import { readAsyncData, readDriverData, readDriverLoginData, readTokenData } from "./utils/Util";

export default class App extends React.Component {
  constructor() {
    super()
    this.state = {
      loaded: false,
      LoginData: null,
      token: null,
      count: null,
      user_id: 0,
      reg_phone: null,
      sound: '',
    };
  }

  // loadFonts={

  // }
  // create a helper function to load the font 
  _loadFontsAsync = async () => {
    // loadAsync returns true | error
    let isLoaded = await Font.loadAsync({
      // add as many fonts as you want here .... 
      Nunito200: require("./assets/fonts/Nunito/static/Nunito-ExtraLight.ttf"),
      Nunito300: require("./assets/fonts/Nunito/static/Nunito-Light.ttf"),
      Nunito400: require("./assets/fonts/Nunito/static/Nunito-Regular.ttf"),
      Nunito500: require("./assets/fonts/Nunito/static/Nunito-Medium.ttf"),
      Nunito600: require("./assets/fonts/Nunito/static/Nunito-SemiBold.ttf"),
      Nunito700: require("./assets/fonts/Nunito/static/Nunito-Bold.ttf"),
      Nunito800: require("./assets/fonts/Nunito/static/Nunito-ExtraBold.ttf"),
      // 
      Raleway200: require("./assets/fonts/Raleway/static/Raleway-ExtraLight.ttf"),
      Raleway300: require("./assets/fonts/Raleway/static/Raleway-Light.ttf"),
      Raleway400: require("./assets/fonts/Raleway/static/Raleway-Regular.ttf"),
      Raleway500: require("./assets/fonts/Raleway/static/Raleway-Medium.ttf"),
      Raleway600: require("./assets/fonts/Raleway/static/Raleway-SemiBold.ttf"),
      Raleway700: require("./assets/fonts/Raleway/static/Raleway-Bold.ttf"),
      Raleway800: require("./assets/fonts/Raleway/static/Raleway-ExtraBold.ttf"),
      // 
      Inter200: require("./assets/fonts/Inter/static/Inter-ExtraLight.ttf"),
      Inter300: require("./assets/fonts/Inter/static/Inter-Light.ttf"),
      Inter400: require("./assets/fonts/Inter/static/Inter-Regular.ttf"),
      Inter500: require("./assets/fonts/Inter/static/Inter-Medium.ttf"),
      Inter600: require("./assets/fonts/Inter/static/Inter-SemiBold.ttf"),
      Inter700: require("./assets/fonts/Inter/static/Inter-Bold.ttf"),
      Inter800: require("./assets/fonts/Inter/static/Inter-ExtraBold.ttf"),

    });
  };

  loadLoginData = () => {
    this.setState({ loaded: true });
    Promise.all([
      // readDriverLoginData(),
      // readAsyncData('user_data'),
      readAsyncData("token"),
      readAsyncData('step'),
      readAsyncData('user_id'),
      readAsyncData('reg_phone'),
      this.loadSound()

    ])
      .then((data) => {
        if (data[0] !== null) {
          this.setState({
            LoginData: data[0]
          });
        }
        if (data[1] !== null) {
          // console.log('......data[1].....', data[1]);
          this.setState({
            token: data[1]
          });
        }
        if (data[2] !== null) {
          this.setState({
            count: data[2]
          });
        }
        if (data[3] !== null) {
          this.setState({
            user_id: data[3]
          });
        }
        if (data[4] !== null) {
          this.setState({
            reg_phone: data[4]
          });
        }
      })
      .catch((err) => {
        // console.log(err);
      })
      .finally(() => {
        this.setState({ loaded: false });
      })
  };

  loadSound = async () => {
    Audio.setAudioModeAsync({
      allowsRecordingIOS: false,
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
      useNativeControls: false
    });

    const { sound } = await Audio.Sound.createAsync(require('./assets/sound/car_horn_gap.wav'));
    sound.setIsLoopingAsync(true);
    this.setState({
      sound: sound
    });
  }
 async  componentDidMount() {
    this._loadFontsAsync();
    this.loadLoginData();

    await readAsyncData("user_data")
      .then((response) => {
        console.log('app -------- ',response);
      })
      .catch((error) => {
        
      });
  }

  componentDidUpdate() {
    // console.log(this.state)
  }
  render() {
    if (this.state.loaded) {
      return <AppLoading />;
    }
    return (
      <I18nextProvider i18n={i18n} t={t}>
        <PaperProvider>
          <GlobalState LoginData={this.state.LoginData} token={this.state.token} count={this.state.count} user_id={this.state.user_id} reg_phone={this.state.reg_phone} sound={this.state.sound}>
            <Navigation />
          </GlobalState>
        </PaperProvider>
      </I18nextProvider>
    );
  }
}

