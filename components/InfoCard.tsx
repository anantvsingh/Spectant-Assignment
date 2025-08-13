import { Colors } from "@/constants/Colors";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "./ThemedText";

export const InfoCard = ({ data }) => {
    const { name, id, tag } = data;
    return (
        <View style={styles.container}>
            <View style={styles.nameView}>
                <ThemedText style={styles.nameText}>{name}</ThemedText>

            </View>
            <View>
                <ThemedText style={styles.detailText}>{`ID :${id}`}</ThemedText>
                <ThemedText style={styles.detailText}>{`Tag :${tag}`}</ThemedText>
            </View>
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.defaultColors.pictonBlue,
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderRadius: 10,
        padding: 24,
    },
    nameView: {
        backgroundColor: Colors.defaultColors.white,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 16,
        borderRadius: 20,
    },
    nameText: {
        fontSize: 20,
        fontWeight: '500'
    },
    detailText: {
        fontSize: 20,
        fontWeight: '400',
        color: Colors.defaultColors.white,
    }
})