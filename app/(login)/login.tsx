import { StyleSheet, View, Image, Text} from 'react-native'
import React from 'react'
import LoginForm from './loginForm'

const Login = () => {
  return (
    <View>
      <Image source={require("../../assets/images/doodle.jpg")} style={styles.image} />
      <LoginForm />
    </View>
  )
}

export default Login

const styles = StyleSheet.create({
  image:{
    marginTop: 30,
    width: '100%',
    height: '53%',
    resizeMode: 'cover',
  }
})