import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState, useEffect } from 'react'
import Icon from 'react-native-vector-icons/Ionicons'
import { useRouter } from "expo-router";
import { initDB, getUserByName } from '../../lib/db';

const { width, height } = Dimensions.get("window")

const LoginForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        password: ''
    });
    const [passwordVisible, setPasswordVisible] = useState(false)
    const router = useRouter();

    useEffect(() => {
        (async () => {
            await initDB();
        })();
    }, []);

    const handleLogin = async () => {
        if (!formData.name || !formData.password) {
            alert("All fields are required!");
            return;
        }
        else{
            const user = await getUserByName(formData.name.trim());
            if (!user && user.password !== formData.password) {
                alert("Invalid Login Credentials!.");
            }
            router.push("/home");
        }
    }

return (
    <View style={styles.container}>
        <View style={styles.loginForm}>
            <Text style={styles.title}>Welcome back to Bluzi 👋</Text>

            {/* Phone Input with Country Code */}
            <View style={styles.phoneContainer}>
                <TextInput
                    placeholder="Nickname"
                    placeholderTextColor="#ccc"
                    style={styles.phoneInput}
                    value={formData.name}
                    onChangeText={(text) => setFormData({ ...formData, name: text })}
                />
            </View>

            {/* Password Input with Eye Icon */}
            <View style={styles.passwordContainer}>
                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#ccc"
                    style={styles.passwordInput}
                    secureTextEntry={!passwordVisible}
                    value={formData.password}
                    onChangeText={(text) => setFormData({ ...formData, password: text })}
                />
                <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                    <Icon
                        name={passwordVisible ? 'eye-off' : 'eye'}
                        size={width * 0.055}  // responsive icon size
                        color="#ccc"
                    />
                </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.button} onPress={handleLogin}>
                <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>

            <View style={styles.footerContainer}>
                <Text style={styles.footerText}>
                    Don’t have an account?
                </Text>
                <TouchableOpacity style={{ marginLeft: 5 }} onPress={() => router.push("/register")}>
                    <Text style={styles.link}>Sign up</Text>
                </TouchableOpacity>
            </View>

        </View>
        <Text style={styles.cpText}>COPYRIGHT © 2025 Bluzi All rights Reserved</Text>
    </View>
)
}

export default LoginForm

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: width * 0.05,
        backgroundColor: "#1e1e2f"
    },
    loginForm: {
        width: "100%",
        backgroundColor: "#2a2a40",
        borderRadius: width * 0.05,
        padding: width * 0.06,
        marginTop: height * 0.07,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 6,
        elevation: 6,
    },
    title: {
        color: "white",
        fontSize: width * 0.055,  // responsive font size
        fontWeight: "700",
        marginBottom: height * 0.03,
        textAlign: "center",
    },
    phoneContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#3a3a55",
        borderRadius: width * 0.04,
        paddingHorizontal: width * 0.03,
        marginBottom: height * 0.02,
    },
    countryPicker: {
        marginRight: width * 0.02,
    },
    callingCode: {
        color: "white",
        fontSize: width * 0.04,
        marginRight: width * 0.02,
    },
    phoneInput: {
        flex: 1,
        color: "white",
        fontSize: width * 0.04,
        paddingVertical: height * 0.018,
    },
    passwordContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#3a3a55",
        borderRadius: width * 0.04,
        paddingHorizontal: width * 0.04,
        marginBottom: height * 0.02,
    },
    passwordInput: {
        flex: 1,
        color: "white",
        fontSize: width * 0.04,
        paddingVertical: height * 0.018,
    },
    button: {
        backgroundColor: "#4f46e5",
        paddingVertical: height * 0.022,
        borderRadius: width * 0.04,
        alignItems: "center",
        marginTop: height * 0.015,
    },
    buttonText: {
        color: "white",
        fontSize: width * 0.045,
        fontWeight: "600",
    },
    footerContainer: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginTop: height * 0.02,
    },
    footerText: {
        color: "#aaa",
        fontSize: width * 0.035,
        marginTop: height * 0.004,
    },
    link: {
        color: "#4f46e5",
        fontWeight: "600",
    },
    cpText: {
        color: "#aaa",
        fontSize: width * 0.035,
        marginTop: height * 0.035,
    }
})