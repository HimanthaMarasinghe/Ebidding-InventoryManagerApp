import { Colors } from '@/constants/Colors';
import { useTheme } from '@/contexts/themContext';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

interface searchBarProps {
  // onSearch: (text: string) => void;
  placeholder?: string;
}

export default function Searchbar(searchBarProps : searchBarProps) {
  const { theme } = useTheme();
  const [text, setText] = useState('');
  function handleTextChange(newText: string) {
    setText(newText);

  }
  
  return (
    <View style={[styles.container, { backgroundColor: Colors[theme].background }]}>
      <Ionicons name="search-outline" size={20} color={'#ccc'}/>
      <TextInput
        style={[styles.input, { color: Colors[theme].text }]}
        placeholder={searchBarProps.placeholder ??  "Search for Auction Items..."}
        placeholderTextColor={"#afaeae"}
        value={text}
        onChangeText={handleTextChange} 
        onSubmitEditing={()=>{console.log({text})}} 
        returnKeyType="done" 
        />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor:"white",
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 0.5,
    margin:15,
    marginBlock: 5,
    borderRadius: 10,
    borderColor: '#afaeae',
    paddingLeft: 10,
    
  },
  label: {
    marginBottom: 5,
    fontSize: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: 'transparent',
    padding: 15,
    paddingLeft:5,
    borderRadius: 10,
    flexGrow: 1,
  },
});