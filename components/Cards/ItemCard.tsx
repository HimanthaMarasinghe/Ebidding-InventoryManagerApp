import { Colors } from "@/constants/Colors";
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

  interface itemCardProps {
    id: number;
    itemName: string;
    description: string;
    image: string; 
    status: string;
    category: string;
  }

export default function ItemCard(item: itemCardProps) {

  const router = useRouter();
  const { theme } = useTheme();

  let labelBackground = "";
  let labelText = "";

  if (item.status === "Not Scheduled") {
    labelBackground = "#fde047"; // yellow-300
    labelText = "#1f2937";       // gray-800
  } else if (item.status === "Pending") {
    labelBackground = "#1d4ed8"; // blue-700
    labelText = "#ffffff";       // white
  } else if (item.status === "Active") {
    labelBackground = "#16a34a"; // green-600
    labelText = "#ffffff";       // white
  } else if (item.status === "Ending Soon") {
    labelBackground = "#fee2e2"; // red-100
    labelText = "#991b1b";       // red-800
  } else {
    labelBackground = "#991b1b"; // red-800
    labelText = "#ffffff";       // white
  }

  let iconName: "cube" | "diamond-outline" | "car-sport-sharp" | "help-circle-outline";

  if (item.category === "General") {
    iconName = "cube";      // generic icon
  } else if (item.category === "Jewelry") {
    iconName = "diamond-outline";   // jewelry
  } else if (item.category === "Vehicle") {
    iconName = "car-sport-sharp";       // vehicle
  } else {
    iconName = "help-circle-outline"; // fallback
  }

  return (

    // <TouchableOpacity style={[styles.containerCard, {backgroundColor: Colors[theme].cardBackground, borderColor:Colors[theme].border}]} onPress={() => router.push(`/itemDetail/${item.id}`)}>
    <TouchableOpacity style={[styles.containerCard, {backgroundColor: Colors[theme].cardBackground, borderColor:Colors[theme].border}]}>
      <View style={[ styles.thumb, {borderLeftColor: labelBackground}]}>
        <Image
          src={item.image}
          style={
            { width: '100%', height: '100%' } }
          resizeMode="cover"
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={[styles.itemName, {color: Colors[theme].text}]}>{item.itemName}</Text>
        <Text style={[styles.subtitle, {color: Colors[theme].textSecondary}]}>{item.description}</Text>
        <View style={styles.bottomRow}>
          <Text style={[styles.filterLabels, {backgroundColor: labelBackground, color: labelText}]}>{item.status}</Text>
          <Ionicons name={iconName} size={20} color={Colors[theme].tint} />
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  containerCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    marginVertical: 10,
    height: 140,
    borderWidth: 0.5,
    borderColor: '#ccc',
  },

  bottomRow: {
    width:'100%',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 10
  },

  filterLabels: {
    paddingInline: 5,
    paddingBlock: 1.5,
    backgroundColor: '#fff',
    borderRadius: 5,
    textAlign: 'center',
  },

  thumb: {
    width: 110,
    height: '100%',
    backgroundColor: '#ccc',
    borderRightWidth: 0.5,
    borderRightColor: '#ccc',
    position: 'relative',
    borderLeftWidth: 5,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    overflow: 'hidden',
  },
  textContainer: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: 'space-between',
  },

  itemName: {
    fontSize: 18,
    fontWeight: '800',
    color: '#222',
  },

  subtitle: {
    fontSize: 12,
    color: '#777',
    marginBottom: 5,
    flexGrow: 1
  }
});