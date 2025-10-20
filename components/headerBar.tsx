import { tintColorLight } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";

import {
  Image,
  ImageSourcePropType,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
// import ProfileDropdown from "./ProfileDropdown";

interface HeaderBarProps {
  logo: ImageSourcePropType;
    onProfilePress?: () => void;
    notificationCount?: number;
}

export default function HeaderBar({ logo , onProfilePress ,notificationCount}: HeaderBarProps) {
    const router = useRouter();
//   const [profileClicked, setProfileClicked] = useState<boolean>(false);

//   const handleOutsideTouch = () => {
//     if (profileClicked) {
//       setProfileClicked(false);
//     }
//   };

  return (
    <TouchableWithoutFeedback >
      <View style={styles.header}>
        <StatusBar hidden={true} />

        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/custom-banner.png")}
            resizeMode="contain"
            style={styles.logo}
          />
        </View>

        <View style={styles.icons}>
          {/* <TouchableOpacity
            style={styles.icon}
            onPress={() => {router.push("/notifications")}}
          >
            <Ionicons name="notifications" size={35} color="#ffffff" />
            {(notificationCount && notificationCount > 0) && (
              <Text style={{ 
                position: 'absolute',
                top: 0,
                right: 1,
                color: '#ffffff',
                fontSize: 12,
                backgroundColor: 'red',
                borderRadius: 10,
                fontWeight: 'bold',
                padding: 3,
                minWidth: 20,
                textAlign: 'center'
              }}>
                {notificationCount > 99 ? '99+' : notificationCount}
              </Text>
            )}
          </TouchableOpacity> */}

          <TouchableOpacity
            style={styles.icon}
            activeOpacity={1}
            onPress={onProfilePress}
            
          >
            <Image
              source={logo}
              resizeMode="contain"
              style={styles.profileImage}
            />
          </TouchableOpacity>
        </View>

      </View>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
    header: {
        width: '100%',
        backgroundColor: tintColorLight,
        borderWidth: 0.2,
        paddingBottom: 5,
        paddingInline: 2,
        shadowOffset: { width: 2, height: 1}, //ios shadow
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 5, //android shadow
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    logo: {
        width: 150,
        height: 60,
        borderRadius: 10,
        borderWidth: 0.5,
        borderColor: '#ccc',
        backgroundColor: '#ffffff',
    },
    icon:{
        paddingTop: 0
    },
    icons:{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 20,
        paddingRight: 10,
        // paddingTop: 10,
        paddingLeft: 10,
    },
    logoContainer: {
        paddingRight: 10,
        // paddingTop: 10,
        paddingLeft: 10,

    },
    profileImage: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: '#ccc',
        backgroundColor: '#ffffff',
        marginLeft: 10,
    }

});