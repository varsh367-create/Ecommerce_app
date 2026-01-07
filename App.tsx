
// import React from "react";
// import { View, Text, ScrollView, StyleSheet, SafeAreaView,StatusBar } from "react-native";
// import pokemonList from "./data.json";
// //import personaldet from "./data1.json";

// export default function App() {
//   return (
    
//       <SafeAreaView style={styles.container}>
//         <ScrollView>
//       {
//         pokemonList.map((pokemon) => {
//         return (
//           <View style={styles.card} key={pokemon.id} >
//             <Text style={styles.cardText}>{pokemon.type}</Text>
//             <Text style={styles.cardText}>{pokemon.name}</Text>
//           </View>
//         );
//         })}
//          </ScrollView>
//         </SafeAreaView>
       
      
    
//   );
//   // return (
//   //   <ScrollView style={styles.gridItem}>
//   //     {
//   //       personaldet.map((personaldet) => {
//   //       return (
//   //         <View key={personaldet.id}>
//   //           <Text style={styles.container}>{personaldet.name}</Text>
//   //           <Text  style={styles.container}>{personaldet.phone}</Text>
//   //         </View>
//   //       );
//   //     })}
//   //   </ScrollView>
//   // );
// }

// const styles = StyleSheet.create({
  
//   container: {
//     flex: 1,
//     backgroundColor: "#f5f5f5",
//     //alignItems: "center",
//     //justifyContent:'center',
//     paddingTop:StatusBar.currentHeight,//top space
//   },
//   scrollView: {
//     paddingHorizontal: 16,
//   },
//   card: {
//     backgroundColor: "#FFFFFF",
//     padding: 16,
//     borderRadius: 8,
//     // marginBottom: 16,
//     borderWidth: 1,
//   },
//   cardText: {
//     fontSize: 30,
//   },
//   headerText: {
//     fontSize: 24,
//     textAlign: "center",
//     marginBottom: 12,
//   },
//   footerText: {
//     fontSize: 24,
//     textAlign: "center",
//     marginTop: 12,
//   },
//   sectionHeaderText: {
//     backgroundColor: "#FFFFFF",
//     fontSize: 24,
//     fontWeight: "bold",
//   },

// })
import React from "react";
import { StatusBar, StyleSheet, View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AllPlaces from "./screens/AllPlaces";
import AddPlace from "./screens/AddPlace";
import IconButton from "./components/UI/IconButton";

// Import other screens when ready
// import Map from "./screens/Map";
// import PlaceDetails from "./screens/PlaceDetails";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: "#f8f9fa" },
            headerTintColor: "#333",
            contentStyle: { backgroundColor: "#fff" },
          }}
        >
         <Stack.Screen
           name="AllPlaces"
           component={AllPlaces}
           options={({ navigation }) => ({
          headerRight: ({ tintColor }) => (
         <IconButton 
           icon="add" 
           size={24} 
           color={tintColor} 
            onPress={() => navigation.navigate('AddPlace')} 
      />
    ),
  })}
/>

          <Stack.Screen
            name="AddPlace"
            component={AddPlace}
            options={{ title: "Add a Place" }}
          />
          {/* Uncomment these when ready */}
          {/* <Stack.Screen name="Map" component={Map} options={{ title: "Map" }} />
          <Stack.Screen
            name="PlaceDetails"
            component={PlaceDetails}
            options={{ title: "Place Details" }}
          /> */}
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

const styles = StyleSheet.create({
  // Add your global styles here if needed
});
