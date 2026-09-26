import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React, { useContext, useState } from 'react'
import AppContext from '../context/AppContext';
import { AntDesign } from '@expo/vector-icons';


const Accrodian = (props) => {
  const context=useContext(AppContext)
  const{isOn,setIsOn}=context;

  const [showContent, setShowContent] = useState(false);
  // console.log('props======', props);
  const { id, title, data } = props.item;
  return (
    <View>
      <TouchableOpacity style={styles.accordianbox} onPress={() => {
        // props.onPress
        setShowContent(!showContent)
      }}>
        <View style={!isOn?styles.titleSection:styles.titleSectiondark}>
        
          <Text style={!isOn?styles.qstnNo:styles.qstnNodark}>{`Q.${id}`}</Text>
          <Text style={!isOn?{color:"black",fontFamily:"Raleway600",fontSize:12}:{fontFamily:"Raleway600",fontSize:12,color:"white"}}>{title}</Text>
          <AntDesign name="down" size={24} color="grey"  style={{marginLeft:"45%"}} />
        </View>
        {
          showContent &&

          <View style={!isOn?styles.body:styles.bodydark}>
            <Text style={!isOn?styles.bodyText:styles.bodyTextdark}>
              {data}
            </Text>
          </View>
        }
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  accordianbox: {
    width: '100%',

    marginTop: 15,

  },
  titleSection: {
    flexDirection: 'row',
    backgroundColor: '#d8d8d8',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 5,
    height: 40,
    fontSize:12


  }, 
   titleSectiondark: {
    flexDirection: 'row',
    backgroundColor: '#272c32',
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderRadius: 5,
    height: 40,
    fontSize:12,
//     shadowColor: "white",
//     // shadow
// shadowOffset: {
// 	width: 0,
// 	height: 3,
// },
// shadowOpacity: 0.29,
// shadowRadius: 4.65,

// elevation: 1,
   

  },
  qstnNo: {
    paddingRight: 10
  },
  qstnNodark: {
    paddingRight: 10,
    color:"white"
  },
  body: {
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: '#E6E6E6',
    borderRadius: 5
  },
  bodydark: {
    paddingHorizontal: 5,
    paddingVertical: 10,
    backgroundColor: '#272c32',
    borderRadius: 5,
//     shadowColor: "white",
// shadowOffset: {
// 	width: 0,
// 	height: 3,
// },
// shadowOpacity: 0.29,
// shadowRadius: 4.65,

elevation: 1,
  },
  bodyText: {
    color: '#2d2d2d',
    fontSize:11,
    fontFamily:"Raleway500",
    lineHeight:15
  },
  bodyTextdark: {
    color: 'white',
    fontSize:11,
    fontFamily:"Raleway500",
    lineHeight:15
  }
})

export default Accrodian;