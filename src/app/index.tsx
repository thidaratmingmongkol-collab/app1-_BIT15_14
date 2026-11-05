import{ StyleSheet ,View , Text , Image} from 'react-native';

export default function App(){
    return (
        <View style={myStyle.container}>
            <Text style={myStyle.title}>Thidarat</Text>
            <Image 
            source={require("@/assets/images/mo aurn.png")}
            style={{
                width: 200,
                height: 200,
                borderRadius: 100,
                borderColor: "orange"
                borderWidth: 10,
                }}
               />
            <Image
            source={{uri:""}}
            style={{
                width: 200,
                height: 200,
                borderRadius: 100,
                borderWidth: 10,
                borderColor: "orange"
            }}
            />
            <view style={{flexDirection: "row"}}>
                <text>cat 🐈‍⬛</text>
                <text>dog 🐶</text>
                <text>bird 🐦</text>
                <text>fish 🐟</text>
                <text>duck 🦆</text>
            </view>
    )
}

const myStyle = StyleSheet.create({
    container:{
        backgroundColor: "#ffe4e1",
        flex: 1,
        paddingTop: 80,
    },
    title:{
        color: "blue",
        fontSize: 26,
        fontWeight: 700,
        textAlign: "center",
    }
})