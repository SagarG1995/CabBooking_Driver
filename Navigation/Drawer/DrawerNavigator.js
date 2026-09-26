import { createDrawerNavigator } from "@react-navigation/drawer";
import DriverFaq from "../../Screen/dashboard/DriverFaq";
import DriverSafety from "../../Screen/dashboard/DriverSafety";
import DriverSupport from "../../Screen/dashboard/DriverSupport";
import Home from "../../Screen/Home";
// import Home from "../../Screen/Home";
import AddMoney from "../../Screen/paymentPage/AddMoney";
import Confirmation from "../../Screen/paymentPage/Confirmation";
import DriverNotification from "../../Screen/paymentPage/DriverNotification";
import DriverPayment from "../../Screen/paymentPage/DriverPayment";
import DriverTransaction from "../../Screen/paymentPage/DriverTransaction";
import DriverVehicle from "../../Screen/paymentPage/DriverVehicle";
import CustomDrawer from "./CustomDrawer";
import SelfieWithId from '../../Screen/driverInfo/SelfieWithId';
import DriverRating from '../../Screen/driverInfo/DriverRating';
import DriverRulesAndTerms from '../../Screen/DriverRule/DriverRulesAndTerms';
import DriverReferEarn from "../../Screen/DriverRule/DriverReferEarn";
import DriverSetting from "../../Screen/DriverRule/DriverSetting";
import UnderDrawer from "../UnderDrawer";
import AboutUs from "../../Screen/DriverRule/AboutUs";
// import AppVersion from "../../Screen/DriverRule/AppVersion";
// import DriverProfile from "../../Screen/driverInfo/DriverProfile";
const Drawer = createDrawerNavigator();

const DrawerNavigator = () => {
	return (
		<Drawer.Navigator
			drawerContent={() => <CustomDrawer />}
			screenOptions={{
				headerShown: false,
			}}
		>
			<Drawer.Screen name="HomeScreen" component={UnderDrawer} />
			{/* <Drawer.Screen name="AddMoney" component={AddMoney} /> */}
			{/* <Drawer.Screen name="Confirmation" component={Confirmation} /> */}
			{/* <Drawer.Screen name="DriverNotification" component={DriverNotification} /> */}
			{/* <Drawer.Screen name="DriverPayment" component={DriverPayment} /> */}
			{/* <Drawer.Screen name="DriverTransaction" component={DriverTransaction} /> */}
			{/* <Drawer.Screen name="DriverVehicle" component={DriverVehicle} /> */}
			{/* <Drawer.Screen name="DriverSupport" component={DriverSupport} /> */}
			{/* <Drawer.Screen name="DriverSafety" component={DriverSafety} /> */}
			{/* <Drawer.Screen name="DriverFaq" component={DriverFaq} />
			<Drawer.Screen name="SelfieWithId" component={SelfieWithId} /> */}
            {/* <Drawer.Screen name="DriverRating" component={DriverRating} /> */}
			{/* <Drawer.Screen name="DriverRulesAndTerms" component={DriverRulesAndTerms} />
			<Drawer.Screen name="DriverReferEarn" component={DriverReferEarn} />
			<Drawer.Screen name="DriverSetting" component={DriverSetting} /> */}

			{/* <Drawer.Screen name="AboutUs" component={AboutUs} /> */}

		</Drawer.Navigator>
	);
};

export default DrawerNavigator;
