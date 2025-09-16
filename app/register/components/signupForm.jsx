import { StyleSheet, View, Text, TextInput, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import Icon from 'react-native-vector-icons/Ionicons'
import { useRouter } from "expo-router";
import { initDB, registerUser } from '../../../lib/db';

const { width, height } = Dimensions.get("window")

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        nickname: '',
        password: '',
    });

    const [passwordVisible, setPasswordVisible] = useState(false)
    const router = useRouter();

    const handleRegister = async () => {
        await initDB();
        if (!formData.nickname || !formData.password) {
            alert("All fields are required!");
            return;
        }
        await registerUser(formData.nickname, formData.password);
        alert("✅ Registration Successful!\nYou can now login.");
        router.push("/login");
    };

    return (
        <View style={styles.container}>
            <View style={styles.loginForm}>
                <Text style={styles.title}>Create your Bluzi Account 🚀</Text>

                {/* Nickname */}
                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Nickname"
                        placeholderTextColor="#ccc"
                        style={styles.input}
                        value={formData.nickname}
                        onChangeText={(text) => setFormData({ ...formData, nickname: text })}
                    />
                </View>

                {/* Password */}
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
                            size={width * 0.055}
                            color="#ccc"
                        />
                    </TouchableOpacity>
                </View>

                {/* Register Button */}
                <TouchableOpacity style={styles.button} onPress={handleRegister}>
                    <Text style={styles.buttonText}>Register</Text>
                </TouchableOpacity>

                <View style={styles.footerContainer}>
                    <Text style={styles.footerText}>
                        Already have an account?
                    </Text>
                    <TouchableOpacity style={{ marginLeft: 5 }} onPress={() => router.push("/(login)/login")}>
                        <Text style={styles.link}>Login</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <Text style={styles.cpText}>COPYRIGHT © 2025 Bluzi All rights Reserved</Text>
        </View>
    )
}

export default RegisterForm

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        paddingHorizontal: width * 0.05,
        backgroundColor: "#1e1e2f",
    },
    loginForm: {
        width: "100%",
        backgroundColor: "#2a2a40",
        borderRadius: width * 0.05,
        padding: width * 0.06,
        marginTop: height * 0.05,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowOffset: { width: 0, height: 4 },
        shadowRadius: 6,
        elevation: 6,
    },
    title: {
        color: "white",
        fontSize: width * 0.055,
        fontWeight: "700",
        marginBottom: height * 0.03,
        textAlign: "center",
    },
    inputContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#3a3a55",
        borderRadius: width * 0.04,
        paddingHorizontal: width * 0.03,
        marginBottom: height * 0.02,
    },
    input: {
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
});
