import { StyleSheet, TextInput, Text, View } from 'react-native'
import React from 'react'
import Icon from 'react-native-vector-icons/Ionicons'

export default function Header({search, setSearch}) {
    return (
        <View style={{ alignItems: 'center', marginTop: 40, flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 15 }}>
            <Icon style={{ position: 'absolute', left: 28 }} name="search" size={19} color="white" />
            <TextInput placeholder="Search..." value={search} onChangeText={setSearch} placeholderTextColor={"white"} style={styles.input} />
            <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>A</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        width: '84%',
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        borderRadius: 20,
        paddingHorizontal: 10,
        paddingLeft: 38,
        marginVertical: 10,
        color: 'white',
    },
    avatarContainer:{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#433878',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText:{
        color: 'white',
        fontWeight: 'bold',
    }
})