import { HeaderSection } from '@/components/HeaderSection';
import { InfoCard } from '@/components/InfoCard';
import { TaskTile } from '@/components/TaskTile';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { inspectionData } from '@/mockData';
import { useCallback, useState } from 'react';
import { FlatList, RefreshControl, SafeAreaView, StyleSheet, TouchableOpacity, View } from 'react-native';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export default function HomeScreen() {
  const [selectedMonth, setSelectedMonth] = useState(7); 
  const [selectedYear, setSelectedYear] = useState(2025);
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = async () => {
    setRefreshing(true);
    setRefreshing(false);
  };
  const navigateMonth = useCallback((direction) => {
    let newMonth = selectedMonth + direction;
    let newYear = selectedYear;

    if (newMonth < 0) {
      newMonth = 11; 
      newYear -= 1;
    } else if (newMonth > 11) {
      newMonth = 0; 
      newYear += 1;
    }

    setSelectedMonth(newMonth);
    setSelectedYear(newYear);
  }, [selectedMonth, selectedYear]);

  const goToPreviousMonth = useCallback(() => {
    navigateMonth(-1);
  }, [navigateMonth]);

  const goToNextMonth = useCallback(() => {
    navigateMonth(1);
  }, [navigateMonth]);

  const getInspectionsByMonth = useCallback(() => {
    return inspectionData.inspections.filter(inspection => {
      const inspectionDate = new Date(inspection.date);
      const inspectionMonth = inspectionDate.getMonth();
      const inspectionYear = inspectionDate.getFullYear();
      
      return inspectionMonth === selectedMonth && inspectionYear === selectedYear;
    });
  }, [selectedMonth, selectedYear]);

  const renderItem = useCallback(({ item, index }) => {
    const isToday =() => {
      const today = new Date();
      const itemDate = new Date(item.date);
      console.log('itemDate', itemDate);
      return (
        today.getDate() === itemDate.getDate() &&
        today.getMonth() === itemDate.getMonth() &&
        today.getFullYear() === itemDate.getFullYear()
      );
    };
  
    return (
      <View style={styles.tileContainer}>
        <ThemedText style={styles.tileIndexText}>{index + 1}</ThemedText>
        <TaskTile task={item}  isToday={isToday()} />
      </View>
    );
  }, []);


  return (
    <SafeAreaView style={styles.safeArea}>
      <HeaderSection />
      <ThemedView style={styles.container}>
        <ThemedText style={styles.heading}>Inspection History</ThemedText>
        <InfoCard data={inspectionData.equipment} />
        
        <View style={styles.titleSection}>
          <ThemedText style={styles.titleText}>Inspections</ThemedText>
          
          <View style={styles.monthNavigation}>
            <TouchableOpacity 
              style={styles.navButton} 
              onPress={goToPreviousMonth}
              activeOpacity={0.7}
            >
              <ThemedText style={styles.navButtonText}>‹</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.monthContainer}
              activeOpacity={0.8}
            >
              <ThemedText style={styles.monthText}>
                {MONTHS[selectedMonth]} {selectedYear}
              </ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.navButton} 
              onPress={goToNextMonth}
              activeOpacity={0.7}
            >
                <ThemedText style={styles.navButtonText}>›</ThemedText>
                  </TouchableOpacity>
                </View>
              </View>

              <FlatList 
                data={getInspectionsByMonth()}
                keyExtractor={(item) => item.date} 
                renderItem={renderItem}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContainer}
                refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                }
                ListEmptyComponent={
                  <View style={styles.emptyContainer}>
                    <ThemedText style={styles.emptyText}>
                      No inspections found for {MONTHS[selectedMonth]} {selectedYear}
              </ThemedText>
              <ThemedText style={styles.emptySubText}>
                Try selecting a different month to view inspections
              </ThemedText>
            </View>
          }
        />
      </ThemedView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
  },
  tileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tileIndexText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 14,
    minWidth: 20,
    textAlign: 'center',
  },
  heading: {
    fontSize: 20,
    textAlign: 'center',
    fontWeight: '600',
    marginVertical: 24,
  },
  titleSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    marginTop: 8,
  },
  titleText: {
    fontSize: 16,
    fontWeight: '600',
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 20,
    paddingHorizontal: 4,
    paddingVertical: 2,
  },
  navButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  navButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#007AFF',
  },
  monthContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginHorizontal: 4,
  },
  monthText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyContainer: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    opacity: 0.6,
    textAlign: 'center',
    marginBottom: 8,
  },
  emptySubText: {
    fontSize: 14,
    opacity: 0.4,
    textAlign: 'center',
  },
});