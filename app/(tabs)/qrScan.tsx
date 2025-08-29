import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";
import HeaderBar from "@/components/headerBar";
import { Colors } from "@/constants/Colors";
import { useTheme } from "@/contexts/themContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Dimensions, StyleSheet, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get('window');

export default function QrScanScreen() {
    const { theme } = useTheme();
    const themedColors = Colors[theme];

    return (
        <ThemedView style={styles.container}>
            <HeaderBar 
                logo={require('@/assets/images/man2.jpg')} 
                notificationCount={5} 
                onProfilePress={() => router.push('/settings')} 
            />
            
            <View style={styles.content}>
                <ThemedText style={styles.title}>QR Code Scanner</ThemedText>
                <ThemedText style={styles.subtitle}>
                    Scan QR codes on inventory items to quickly access details
                </ThemedText>
                
                {/* QR Scanner Viewfinder */}
                <View style={styles.scannerContainer}>
                    <View style={[styles.viewfinder, { borderColor: themedColors.tint }]}>
                        <View style={[styles.corner, styles.topLeft, { borderColor: themedColors.tint }]} />
                        <View style={[styles.corner, styles.topRight, { borderColor: themedColors.tint }]} />
                        <View style={[styles.corner, styles.bottomLeft, { borderColor: themedColors.tint }]} />
                        <View style={[styles.corner, styles.bottomRight, { borderColor: themedColors.tint }]} />
                        
                        <View style={styles.centerIcon}>
                            <Ionicons name="qr-code-outline" size={80} color={themedColors.tint} />
                        </View>
                    </View>
                </View>
                
                <ThemedText style={[styles.instruction, { color: themedColors.textSecondary }]}>
                    Position the QR code within the frame to scan
                </ThemedText>
                
                <TouchableOpacity 
                    style={[styles.scanButton, { backgroundColor: themedColors.tint }]}
                    onPress={() => {
                        // TODO: Implement QR scanning functionality
                        console.log('QR Scanner activated');
                    }}
                >
                    <Ionicons name="scan" size={24} color={themedColors.buttonBackground} />
                    <ThemedText style={[styles.scanButtonText, { color: themedColors.buttonBackground }]}>
                        Start Scanning
                    </ThemedText>
                </TouchableOpacity>
            </View>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        flex: 1,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 40,
        paddingHorizontal: 20,
    },
    scannerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    viewfinder: {
        width: width * 0.7,
        height: width * 0.7,
        borderWidth: 2,
        borderRadius: 20,
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
    },
    corner: {
        position: 'absolute',
        width: 30,
        height: 30,
        borderWidth: 4,
    },
    topLeft: {
        top: -2,
        left: -2,
        borderBottomWidth: 0,
        borderRightWidth: 0,
        borderTopLeftRadius: 20,
    },
    topRight: {
        top: -2,
        right: -2,
        borderBottomWidth: 0,
        borderLeftWidth: 0,
        borderTopRightRadius: 20,
    },
    bottomLeft: {
        bottom: -2,
        left: -2,
        borderTopWidth: 0,
        borderRightWidth: 0,
        borderBottomLeftRadius: 20,
    },
    bottomRight: {
        bottom: -2,
        right: -2,
        borderTopWidth: 0,
        borderLeftWidth: 0,
        borderBottomRightRadius: 20,
    },
    centerIcon: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    instruction: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 30,
        paddingHorizontal: 20,
    },
    scanButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30,
        paddingVertical: 15,
        borderRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    scanButtonText: {
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 10,
    },
});