import { Colors } from "@/constants/Colors"
import { StyleSheet, View } from "react-native"
import { ThemedText } from "./ThemedText"
import { ThemedView } from "./ThemedView"

export const TaskTile = ({ task,isToday }) => {
    const { taskName, taskDescription, status, date } = task
    const getTileColor = (status: string): { textColor: string; bgColor: string } | null => {
        switch (status) {
            case 'Satisfactory':
                return {
                    textColor: '#C8E6C9',
                    bgColor: '#388E3C',
                };
            case 'Pending':
                return {
                    textColor: '#F57C00',
                    bgColor: '#FFE0B2',
                };
            case 'Failed':
                return {
                    textColor: '#D32F2F',
                    bgColor: '#FFCDD2',
                };
            default:
                return null; 
        }
    };
    const tileColor = getTileColor(status);
    return (
        <View style={[styles.marginContainer,{borderColor:isToday?Colors.defaultColors.highlight:'transparent'}]}>
        <ThemedView style={[styles.container,{backgroundColor:tileColor?.bgColor}]}>
            <View style={[styles.border1,{borderColor:tileColor?.textColor}]}/>
            <View style={styles.descriptionView}>
                <ThemedText style={styles.boldText}>{taskName}</ThemedText>
                <ThemedText style={styles.descriptionText} numberOfLines={1}>{taskDescription}</ThemedText>
            </View>
            <ThemedView />
            <View style={styles.statusView}>
            <ThemedText style={[styles.boldText,{color:tileColor?.textColor}]}>{status}</ThemedText>
            </View>
        </ThemedView>
        </View>
    )
}

const styles = StyleSheet.create({
    marginContainer:{
        borderWidth:2,
        paddingVertical:4,
        paddingHorizontal:4,
        flex:1
    },
    container: {
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 8,
        // flex:1

    },
    boldText:{
        fontSize: 14,
        fontWeight: '600',
        
    },
    descriptionText:{
        fontSize:10,
        fontWeight:'300',
        

    },
    border1:{
        borderWidth:4,
        borderRadius:5,
    },
    statusView:{
        borderLeftWidth:0.5,
        alignItems:'center',
        justifyContent:'center',
        paddingLeft:8
    },
    descriptionView:{
        justifyContent:'center',
        flex:1,
        marginHorizontal:8
    }
})