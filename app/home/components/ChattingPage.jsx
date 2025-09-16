import React, { useEffect, useState } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TextInput,
    KeyboardAvoidingView, Platform, TouchableOpacity
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { initDB, addMessage, getMessages } from '../../../lib/db';

export default function ChattingPage() {
    const { id, name } = useLocalSearchParams();
    const [chatMessage, setChatMessage] = useState('');
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        (async () => {
            await initDB();
            loadMessages();
        })();
    }, [id]);

    async function loadMessages() {
        const data = await getMessages(id);
        setMessages(data);
    }

    async function handleSend() {
        if (!chatMessage.trim()) return;
        await addMessage(id, name, chatMessage.trim());
        setChatMessage('');
        loadMessages();
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={-60}
        >
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatarText}>{name.charAt(0)}</Text>
                </View>
                <View>
                    <Text style={styles.title}>{name}</Text>
                    <Text style={styles.subtext}>online</Text>
                </View>
            </View>

            {/* Messages */}
            <ScrollView style={styles.messageContainer} contentContainerStyle={{ paddingBottom: 80 }}>
                {messages.map(msg => (
                    <View
                        key={msg.id}
                        style={msg.sender === 'me' ? styles.myMessageWrapper : styles.messageWrapper}
                    >
                        <Text style={styles.messageText}>{msg.message}</Text>
                        <Text style={styles.dateText}>
                            {new Date(msg.timestamp).toLocaleTimeString()}
                        </Text>
                    </View>
                ))}
            </ScrollView>

            {/* Input */}
            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.input}
                    placeholderTextColor="white"
                    placeholder="Type your message..."
                    value={chatMessage}
                    onChangeText={setChatMessage}
                />
                <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                    <Text style={{ color: 'white' }}>Send</Text>
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1e1e2f",
    },
    header: {
        padding: 15,
        paddingLeft: 20,
        marginTop: 35,
        borderBottomWidth: 1,
        borderBottomColor: "#444",
        flexDirection: "row",
        alignItems: "center",
    },
    title: {
        color: "white",
        fontSize: 20,
        fontWeight: "bold",
    },
    subtext: {
        color: "#aaa",
        fontSize: 14,
    },
    avatarContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#433878",
        justifyContent: "center",
        alignItems: "center",
        marginRight: 10,
    },
    avatarText: {
        color: "white",
        fontWeight: "bold",
    },
    messageContainer: {
        flex: 1,
    },
    messageWrapper: {
        padding: 15,
        paddingBottom: 10,
        backgroundColor: "#433878",
        maxWidth: "70%",
        marginHorizontal: 20,
        marginVertical: 10,
        borderRadius: 10,
        alignSelf: "flex-start",
    },
    messageText: {
        color: "white",
        fontSize: 16,
    },
    myMessageWrapper: {
        padding: 15,
        backgroundColor: "#3d3d3dff",
        maxWidth: "70%",
        marginHorizontal: 20,
        marginVertical: 10,
        borderRadius: 10,
        alignSelf: "flex-end",
    },
    inputWrapper: {
        padding: 20,
        marginBottom: 40,
    },
    input: {
        backgroundColor: "transparent",
        borderRadius: 30,
        borderColor: "#666",
        borderWidth: 1,
        padding: 10,
        paddingLeft: 15,
        color: "white",
    },
    dateText: {
        color: "#aaa",
        fontSize: 12,
        marginTop: 5,
    }
});
