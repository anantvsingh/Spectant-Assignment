import { ThemedView } from "@/components/ThemedView";
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, StyleSheet } from "react-native";
export const HeaderSection = () => {
  return (
    <ThemedView style={styles.headerContainer}>
      <AntDesign name="arrowleft" size={24} color="black" />
      <Image source={require('@/assets/images/company_logo.png')} style={{ width: 40, height: 40 }} />
      <Ionicons name="notifications-outline" size={24} color="black" />
    </ThemedView>
  );
}

const styles=StyleSheet.create({
  headerContainer:{
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
  }
})