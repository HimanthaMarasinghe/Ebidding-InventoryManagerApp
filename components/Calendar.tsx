import { Colors } from '@/constants/Colors';
import { useTheme } from '@/contexts/themContext';
import dayjs from 'dayjs';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Calendar } from 'react-native-calendars';

export default function CalendarComponent() {
    const { theme } = useTheme();
    const themedColor = Colors[theme];
    const [selected, setSelected] = useState<string>("");
    const today = dayjs().format("YYYY-MM-DD");
    return (
        <>
            <Calendar 
                key={theme}
                onDayPress={(day) => {
                    setSelected(day.dateString);
                }}
                markedDates={{
                    [selected]: { selected: true},
                    [today]: { customStyles: { text: { fontWeight: "bold", color: "#00ad00ff" } } }
                }}
                markingType='custom'
                theme={{
                    backgroundColor: themedColor.background,
                    calendarBackground: themedColor.background,
                    textSectionTitleDisabledColor: themedColor.border,
                    selectedDayBackgroundColor: themedColor.primary,
                    selectedDayTextColor: themedColor.background,
                    dayTextColor: themedColor.text,
                    textDisabledColor: themedColor.border,
                    arrowColor: themedColor.tint,
                    disabledArrowColor: themedColor.textTertiary,
                    monthTextColor: themedColor.text,
                    indicatorColor: themedColor.text,
                    textDayFontFamily: 'monospace',
                    textMonthFontFamily: 'monospace',
                    textDayHeaderFontFamily: 'monospace',
                    textDayFontWeight: '300',
                    textMonthFontWeight: 'bold',
                    textDayHeaderFontWeight: '300',
                    textDayFontSize: 16,
                    textMonthFontSize: 16,
                    textDayHeaderFontSize: 16,
                }}
            />
            <TouchableOpacity style={[styles.button, {backgroundColor: themedColor.tint}]} onPress={() => setSelected("")}>
                <Text style={{color: themedColor.background}}>Clear</Text>
            </TouchableOpacity>
        </>
    )
}

const styles = StyleSheet.create({
    button: {
        borderRadius: 5,
        padding: 5,
        paddingInline: 10,
        marginInline: 'auto'
    },
});
