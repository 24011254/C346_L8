import React, {useState} from "react";
import {View, Image, Text, ScrollView, Button, Alert, StyleSheet} from "react-native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {Picker} from "@react-native-picker/picker";

const styles = StyleSheet.create({
    ScrollView: {
        backgroundColor: "#FADADD",
    },

    Margin: {
        margin: 24
    },

    AngryCat: {
        flexDirection: 'column',
        alignItems: 'center',
        padding: 16
    },

    Quiz: {
        padding: 16,
        fontSize: 16
    }
})

const App = () => {

    //Store answers
    const [ans1, setAns1] = useState("");
    const [ans2, setAns2] = useState("");
    const [ans3, setAns3] = useState("");
    const [ans4, setAns4] = useState("");
    const [ans5, setAns5] = useState("");

    const handleSubmit = () => {
        let score = 0;

        if (ans1 === "B") score++;
        if (ans2 === "A") score++;
        if (ans3 === "D") score++;
        if (ans4 === "A") score++;
        if (ans5 === "A") score++;

        if (score === 5) {
            Alert.alert("You scored " + score + " out of 5! Well done!");
        } else {
            Alert.alert("You scored " + score + " out of 5! You can do better!");
        }

    };

    return (
        <ScrollView style={styles.ScrollView}>
            <View style={styles.Margin}>
                <View style={styles.AngryCat}>
                    <Text style={{fontSize: 24, fontWeight: "bold", marginBottom: 16}}>
                        <FontAwesome6 name="language" size={24}/> LEARN ENGLISH!
                    </Text>
                    <Image source={{uri: "https://i.pinimg.com/474x/a5/3e/3b/a53e3b77c34dc7f0bc5c7c70816acdec.jpg"}}
                           style={{width: 300, height: 300, marginBottom:16, borderRadius:150}}/>
                    <Text style={{fontSize: 16}}>
                        Select the answer you think is correct for the following questions below.
                    </Text>
                </View>

                <Content
                    qns="1. What does 'folly' mean?"
                    img={{uri: "https://media.tenor.com/v2NJ7G6R85UAAAAM/zippyynn-zippyns.gif"}}
                    opt1="A stupid person"
                    opt2="Stupidity"
                    opt3="Just a name"
                    opt4="Use it to express surprise"
                    value={ans1}
                    onChange={setAns1}
                />

                <Content
                    qns="2. What does 'dishevelled' mean?"
                    img={{uri: "data:image/jpeg;base64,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"}}
                    opt1="A person whose hair, clothes, or appearance is untidy"
                    opt2="Angry"
                    opt3="Sad"
                    opt4="Quiet"
                    value={ans2}
                    onChange={setAns2}
                />

                <Content
                    qns="3. What does 'Leaving someone in the lurch' mean?"
                    img={{uri: "data:image/jpeg;base64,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"}}
                    opt1="Ignoring someone"
                    opt2="Saying goodbye to someone"
                    opt3="Divorce someone"
                    opt4="Leave someone suddenly without providing any support when they are facing difficulty"
                    value={ans3}
                    onChange={setAns3}
                />

                <Content
                    qns="4. What does 'filthy' mean?"
                    img={{uri: "data:image/jpeg;base64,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"}}
                    opt1="Dirty"
                    opt2="Flirty"
                    opt3="Rich"
                    opt4="Attractive"
                    value={ans4}
                    onChange={setAns4}
                />

                <Content
                    qns="5. What does 'philtrum' mean?"
                    img={{uri: "data:image/jpeg;base64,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"}}
                    opt1="The groove between the nose and upper lip"
                    opt2="A type of plant"
                    opt3="A part of a drum"
                    opt4="A part of an ear"
                    value={ans5}
                    onChange={setAns5}
                />


                <Button title="Submit Answers" onPress={handleSubmit}/>

            </View>

        </ScrollView>
    );
};

const Content = ({qns, img, opt1, opt2, opt3, opt4, value, onChange}) => {
    const options = {A: opt1, B: opt2, C: opt3, D: opt4};

    return (
        <View style={styles.Quiz}>
            <Text style={{marginBottom: 16}}>{qns}</Text>
            <Image source={img} style={{width: 96, height: 96, borderRadius: 150}}/>

            <Picker
                selectedValue={value}
                onValueChange={(v) => onChange(v)}
            >
                <Picker.Item label="Select an answer..." value=""/>
                <Picker.Item label={opt1} value="A"/>
                <Picker.Item label={opt2} value="B"/>
                <Picker.Item label={opt3} value="C"/>
                <Picker.Item label={opt4} value="D"/>
            </Picker>

            {value ? (
                <Text>Answer: {value} - {options[value]}</Text>
            ) : null}
        </View>
    );
};

export default App;

//ChatGPT. (2025). Response to user query about APA reference. OpenAI. https://chat.openai.com/