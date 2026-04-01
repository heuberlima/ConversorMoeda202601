import React, {useState} from "react";
import { Text, View, TextInput, TouchableOpacity } from "react-native";
import styles from "./style";
import { Result } from "./Result";
import getCotacao from "../../../services/Api";

export default function Form() {

    const [ real, setReal] = useState(null);
    const [ cotacao, setCotacao] = useState(null);
    const [ resultado, setResultado] = useState(null);
    const [ msg, setMsg] = useState(null);

    function validar() {

        if (real != null) {
            converter();
            setReal(null);
        }else{
            setMsg("Informe um valor para converter");
            setResultado(null);
        }
    }

    async function converter() {
    
        const res = await getCotacao();
        setCotacao(res[0]);
        setMsg(res[1]);

        return setResultado ((real / cotacao).toFixed(2));
    }

    return (

        <View style={styles.formContext}>
            <View style={styles.form}>

                <Text style={styles.formLabel}>R$</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Digite o valor em Real"    
                    keyboardType="numeric"
                    onChangeText={setReal}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => {validar()}}
                >
                    <Text style={styles.textButton}>Converter</Text>
                </TouchableOpacity>
            </View>
            
            <Result msg={msg} resultado={resultado}/>

        </View>

    );
}
