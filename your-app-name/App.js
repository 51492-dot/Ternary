import React, { useState, useEffect } from 'react';
import { Text, View, StyleSheet, Pressable, Button, ScrollView } from 'react-native';

const App = () => {

  const [number, setNumber] = useState(1);

  const changenumber = () => {
    if (number < 10) {
      setNumber(number + 1);
    } else {
      setNumber(1);
    }
  };

  return (

    <View>

 

  <Pressable onPress={() => changenumber()}>
       
        <Text
     
          style={

            number === 1
              ? styles.paragraph1
              : number === 2
              ? styles.paragraphred
              : styles.paragraphgreen
          }>
        This is my first interest. this is {number}
        </Text>
      </Pressable>





 <ScrollView>
 { number == 2 ? <View style={styles.container1}>
      <Text style={ number == 2 ? styles.paragraph2: styles.paragraphred}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
    </View> : null }




{ number == 3 ? <View style={styles.container2}>
      <Text style={number == 3 ? styles.paragraph5: styles.paragraphgreen}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
     
    </View>
    : null }
    { number == 3 ? <View style={styles.container3}>
      <Text style={styles.paragraph3}>
        Change cokkkkkkkde in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
     
    </View>
    : null }




  { number == 4 ? <View style={styles.container4}>
      <Text style={styles.paragraph4}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
    </View>
    
    : null }
{ number == 4 ? <View style={styles.container2}>
      <Text style={styles.paragraph2}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
     
    </View>
    : null }
    { number == 4 ? <View style={styles.container3}>
      <Text style={styles.paragraph3}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
     
    </View>
    : null }




 { number == 5 ? <View style={styles.container4}>
      <Text style={styles.paragraph2}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
    </View> : null }






   { number == 6 ? <View style={styles.container5}>
      <Text style={styles.paragraphgreen}>
        Change code in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
    </View> : null }





 <View style={styles.container6}>
      <Text style={number == 2 ? styles.paragraph5: styles.paragraphgreen}>
        Change clllllode in the editor and watch it change on your phone! Save to get a shareable url.
      </Text>
    </View>



    </ScrollView>
    </View>
  );
};







export default App;


const styles = StyleSheet.create({
  container1: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'blue',
    padding: 8,
  },
  container2: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'pink',
    padding: 8,
  },
container3: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'red',
    padding: 8,
  },
  container4: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'green',
    padding: 8,
  },
  container5: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'lightblue',
    padding: 8,
  },
   container6: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'yellow',
    padding: 8,
  },
















  paragraph1: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  paragraph2: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },
  paragraphgreen: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'green',
  },
    paragraphred: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'red',
  },


    paragraph3: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },

  paragraph4: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'string',
  },


   paragraph5: {
    margin: 24,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'blue',
  },


})
