import { Ionicons } from "@expo/vector-icons";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";

import React, { useEffect, useState } from "react";

interface CategoryListProps {
        data: { text: string; iconName: "cube" | "diamond-outline" | "car-sport-sharp" | undefined; count: number }[];
        onCategorySelect: (d: string) => void;
        selectedCategory?: string;
    }

export default function CategoryList({ data, onCategorySelect, selectedCategory }: CategoryListProps) {
    const [internalSelectedCategory, setInternalSelectedCategory] = useState<string>(selectedCategory || data[0]?.text || '');

    useEffect(() => {
        if (selectedCategory !== undefined) {
            setInternalSelectedCategory(selectedCategory);
        }
    }, [selectedCategory]);

    const currentSelected = selectedCategory !== undefined ? selectedCategory : internalSelectedCategory;

    return (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipContainer}>
            {data.map(d => (
                <TouchableOpacity
                    key={d.text}
                    style={[
                        styles.chip,
                        currentSelected === d.text && styles.selectedChip,
                    ]}
                    onPress={() => {
                        if (selectedCategory === undefined) {
                            setInternalSelectedCategory(d.text);
                        }
                        onCategorySelect(d.text);
                    }}
                >
                {d.iconName && (
                    <Ionicons name={d.iconName} size={16} style={[
                        styles.chipText,
                        currentSelected === d.text && styles.selectedChipText,
                    ]} />
                )}
                <Text
                    style={[
                        styles.chipText,
                        currentSelected === d.text && styles.selectedChipText,
                    ]}
                >
                    {d.text}
                </Text>
                {d.count > 0 && (
                    <Text style={[
                        styles.chipText,
                        currentSelected === d.text && styles.selectedChipText,
                    ]}>{d.count}</Text>
                )}
            </TouchableOpacity>
        ))}
        </ScrollView>
    );
}



const styles=StyleSheet.create({
    chipContainer: {
        paddingVertical: 3,
        marginLeft: 15,
    },
    chip: {
        // backgroundColor: "transparent",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
        marginRight: 10,
        borderColor: '#868686',
        borderWidth: 0.8,
        display:'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5
    },
    selectedChip: {
        backgroundColor: '#1E3A5F',
        borderWidth: 0,
    },
    chipText: {
        fontSize: 14,
        color: '#868686',
        fontWeight: '500',

    },
    selectedChipText: {
        color: '#fff',
        fontWeight: 'bold',
    }
    
})