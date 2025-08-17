import NotScheduled from '@/components/Cards/ItemCard';
import CategoryList from '@/components/Categorylist';
import HeaderBar from '@/components/headerBar';
import SearchBar from '@/components/Searchbar';
import { ThemedView } from '@/components/ThemedView';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

export default function HomeScreen() {
  const categories: { text: string; iconName: "cube" | "diamond-outline" | "car-sport-sharp" | undefined; count: number }[] = [
    { text: "All", iconName: undefined, count: 0 },
    { text: "Vehicles", iconName: "car-sport-sharp", count: 5 },
    { text: "Jewelry", iconName: "diamond-outline", count: 2 },
    { text: "General", iconName: "cube", count: 3 },
  ];
  const statuses: { text: string; iconName: undefined; count: number }[] = [
    { text: "All", iconName: undefined, count: 0 },
    { text: "Not Scheduled", iconName: undefined, count: 1 },
    { text: "Pending", iconName: undefined, count: 2 },
    { text: "Active", iconName: undefined, count: 3 },
    { text: "Ending Soon", iconName: undefined, count: 4 },
    { text: "Completed", iconName: undefined, count: 5 },
  ];
  return (
    <ThemedView style={[styles.container]}>
          {/* <HeaderBar logo={require('@/assets/images/man2.jpg')} onProfilePress={() => setProfileClicked(true)} notificationCount={unreadCount} /> */}
          <HeaderBar logo={require('@/assets/images/man2.jpg')} />
          <ScrollView contentContainerStyle={styles.scrollContainer}>
            <View style={{display:'flex'}}>
              <SearchBar />
              <CategoryList data={statuses} onCategorySelect={(status) => console.log(status)} />
              <CategoryList data={categories} onCategorySelect={(categoryType) => console.log(categoryType)} />
              <View>
                <NotScheduled 
                  id={1}
                  itemName={"My Item"}
                  description={"A beautiful diamond ring in excellent condition."}
                  image={"https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"}
                  status='Not Scheduled'
                  category='Vehicle'
                />
                <NotScheduled 
                  id={1}
                  itemName={"My Item"}
                  description={"A beautiful diamond ring in excellent condition."}
                  image={"https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"}
                  status='Pending'
                  category='Jewelry'
                />
                <NotScheduled 
                  id={1}
                  itemName={"My Item"}
                  description={"A beautiful diamond ring in excellent condition."}
                  image={"https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"}
                  status='Active'
                  category='General'
                />
                <NotScheduled 
                  id={1}
                  itemName={"My Item"}
                  description={"A beautiful diamond ring in excellent condition."}
                  image={"https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"}
                  status='Ending Soon'
                  category='Vehicle'
                />
                <NotScheduled 
                  id={1}
                  itemName={"My Item"}
                  description={"A beautiful diamond ring in excellent condition."}
                  image={"https://mallikahemachandra.com/wp-content/uploads/2023/08/R589-1.png"}
                  status='Completed'
                  category='Vehicle'
                />
              </View>
            </View>
          </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
      container: {
        flex: 1,
      },
      text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
      },
      scrollContainer: {
        flexGrow: 1,
        paddingHorizontal: 0,
        ...Platform.select({
          ios: {
            paddingBottom: 120,
          },
          android: {
            // paddingBottom: 100,
          },
        }),
      },
      title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginLeft: 15,
        marginTop: 10,
        marginBottom: 10,
      },
      contentWrapper: {
        flex: 1,
      }
    });
