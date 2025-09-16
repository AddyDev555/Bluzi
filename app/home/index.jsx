import React from "react";
import { View, StyleSheet } from "react-native";
import Header from "./components/Header";
import ChatsContainer from "./components/ChatsContainer";

export default function HomeScreen() {
    const [search, setSearch] = React.useState("");

    return (
        <View style={styles.container}>
            <Header search={search} setSearch={setSearch}/>
            <ChatsContainer search={search} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#1e1e2f" },
    text: { fontSize: 22, fontWeight: "bold", color: "white" },
});
