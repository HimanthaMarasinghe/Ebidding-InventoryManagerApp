import { Colors } from "@/constants/Colors";
import { useTheme } from '@/contexts/themContext';
import { useThemeColor } from "@/hooks/useThemeColor";
import { FontAwesome6, Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface inspecProps {
    name: string;
    nic: string;
    date: Date;
    to: Date;
    items?: string[];
}

export default function InspectionCard( inspection : inspecProps ) {
    const { theme } = useTheme();
    const calendarColor = useThemeColor({light: '#dbdbdb'}, 'headerText')
    
    // Check if date is valid
    const isValidDate = inspection.date instanceof Date && !isNaN(inspection.date.getTime());
    const isValidToDate = inspection.to instanceof Date && !isNaN(inspection.to.getTime());
    
    return (
        <TouchableOpacity style={[styles.containerCard, {backgroundColor: Colors[theme].cardBackground, borderColor:Colors[theme].border}]}>
            <View style={[ styles.thumb, {borderLeftColor: Colors[theme].primary}]}>
                <View style={styles.calContainer}>
                    <View style={styles.monthBox}>
                        <Text style={styles.monthText}>
                        {isValidDate ? inspection.date.toLocaleString('default', { month: 'short' }) : 'N/A'}
                        </Text>
                    </View>

                    <View style={[styles.dateBox, { backgroundColor: calendarColor }]}>
                        <Text style={styles.dateText}>{isValidDate ? inspection.date.getDate() : '?'}</Text>
                    </View>

                    <View style={[styles.calHanger, { left: '50%', transform: [{translateX: 16}] }]} />
                    <View style={[styles.calHanger, { right: '50%', transform: [{translateX: -16}] }]} />
                </View>
            </View>
            <View style={styles.textContainer}>
                <Text style={[styles.name, {color: Colors[theme].text}]}>{inspection.name}</Text>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                    <FontAwesome6 size={15} name="id-card" color={Colors[theme].textSecondary} />
                    <Text style={[styles.subtitle, {color: Colors[theme].textSecondary}]}>{inspection.nic}</Text>
                </View>
                <View style={{flexDirection: 'row', alignItems: 'center', gap: 5}}>
                    <Ionicons name="time" size={15} color={Colors[theme].textTertiary} />
                    <Text style={[styles.subtitle, {color: Colors[theme].textSecondary}]}>
                        {isValidDate && isValidToDate 
                          ? `${inspection.date.toLocaleString('default', { hour: 'numeric', minute: 'numeric', hour12: true })} - ${inspection.to.toLocaleString('default', { hour: 'numeric', minute: 'numeric', hour12: true })}`
                          : 'Time not available'
                        }
                    </Text>
                </View>
                {inspection.items && (
                  <>
                    <Text style={[styles.subtitle, {color: Colors[theme].textSecondary}]}>Items Requested for Inspection</Text>
                    <View style={styles.itemChipContainer}>
                        {inspection.items.map((item, index) => (
                            <View key={index} style={[styles.itemChip, {backgroundColor: Colors[theme].text}]}>
                                <Text style={{color: Colors[theme].background}}>{item}</Text>
                            </View>
                        ))}
                    </View>
                  </>
                )}
            </View>
        </TouchableOpacity>
    )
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
  thumb: {
    width: 110,
    height: '100%',
    padding: 10,
    borderRightWidth: 0,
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
    gap: 4
  },

  name: {
    fontSize: 25,
    fontWeight: '800',
    color: '#222',
  },

  subtitle: {
    fontSize: 12,
    color: '#777',
  },
  calContainer: {
    height: 85,
    width: 85,
    margin: 'auto',
    display: 'flex',
    position: 'relative',
  },
  monthBox: {
    height: 30,
    width: '100%',
    backgroundColor: 'red',
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    justifyContent: 'center',
  },
  monthText: {
    color: 'white',
    textAlign: 'center',
    lineHeight: 30,
    fontWeight: 'bold',
    fontSize: 20,
  },
  dateBox: {
    flexGrow: 1,
    width: '100%',
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    justifyContent: 'center',
  },
  dateText: {
    color: 'black',
    textAlign: 'center',
    lineHeight: 55,
    fontWeight: 'bold',
    fontSize: 50,
  },
  calHanger: {
    position: 'absolute',
    top: -15,
    height: 30,
    width: 10,
    backgroundColor: '#6b7280',
    borderRadius: 12,
    zIndex: -10,
  },
  itemChipContainer: {
    flexDirection: 'row',
    gap: 3
  },
  itemChip:{
    paddingInline: 8,
    borderRadius: 10,
  }
});