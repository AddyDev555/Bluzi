import { StyleSheet, Image, View } from 'react-native'
import React from 'react'
import RegisterForm from './components/signupForm'

const index = () => {
    return (
        <View>
            <Image source={require("../../assets/images/doodle.jpg")} style={styles.image} />
            <RegisterForm />
        </View>
    )
}

export default index

const styles = StyleSheet.create({
    image: {
        marginTop: 30,
        width: '100%',
        height: '53%',
        resizeMode: 'cover',
    }
})