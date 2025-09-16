import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from "expo-router";

const ChatsContainer = ({ search }) => {
    const router = useRouter();

    const demoChatsList = [
        { "name": "Aditya", "Date": "2023-10-01", "message": "Hey, how are you?", "id": 1, "unread": true },
        { "name": "John", "Date": "2023-10-02", "message": "Are we still on for tomorrow?", "id": 2, "unread": false },
        { "name": "Jane", "Date": "2023-10-03", "message": "Don't forget the meeting at 3 PM.", "id": 3, "unread": true }
    ]

    const filteredChats = demoChatsList.filter(chat =>
        chat.name.toLowerCase().includes(search.toLowerCase()) ||
        chat.message.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <View style={{ paddingHorizontal: 10 }}>
            {filteredChats.map(chat => (
                <TouchableOpacity onPress={() => router.push({
                    pathname: "/home/components/ChattingPage",
                    params: {
                        id: chat.id,
                        name: chat.name,
                        message: chat.message,
                        date: chat.Date,
                    }
                })} key={chat.id} style={styles.chatItem}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatarText}>{chat.name.charAt(0)}</Text>
                    </View>
                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <Text style={styles.chatName}>{chat.name}</Text>
                            <Text style={styles.chatDate}>{chat.Date}</Text>
                        </View>
                        <Text style={styles.chatMessage}>{chat.message}</Text>
                    </View>
                </TouchableOpacity>
            ))}
        </View>
    )
}

export default ChatsContainer

const styles = StyleSheet.create({
    chatItem: {
        padding: 15,
        paddingLeft: 8,
        borderBottomWidth: 1,
        flexDirection: 'row',
    },
    chatName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    },
    chatDate: {
        fontSize: 12,
        color: '#888',
    },
    chatMessage: {
        fontSize: 14,
        color: '#888',
    },
    avatarContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#433878',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    avatarText: {
        color: 'white',
        fontWeight: 'bold',
    }
})