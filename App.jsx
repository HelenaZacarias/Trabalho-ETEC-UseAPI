// App.js

// Importa os pacotes necessários
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import axios from 'axios';
import styles from './style2';

// Define o componente principal do aplicativo
export default function App() {

  // Estado inicial do formulário de cadastro
  const [formData, setFormData] = useState({
    nome: '',
    celular: '',
    email: '',
    cep: '',
    logradouro: '',
    bairro: '',
    cidade: '',
    uf: '',
    numero: '',
    complemento: '',
  });

  // Estado para armazenar cadastros em um array
  const [cadastros, setCadastros] = useState([]);

  // Função para buscar informações do CEP na API ViaCEP
  const buscarCep = async () => {
    try {
      // Faz requisição GET para obter dados do endereço pelo CEP digitado
      const response = await axios.get(`https://viacep.com.br/ws/${formData.cep}/json/`);

      // Se o CEP não for encontrado, exibe um alerta e limpa os campos relacionados
      if (response.data.erro) {
        Alert.alert('Erro', 'O CEP informado não retornou dados. Insira os dados manualmente.');
        setFormData({ ...formData, logradouro: '', bairro: '', cidade: '', uf: '' });
      } else {
        // Se encontrado, preenche os campos com os dados retornados pela API
        setFormData({
          ...formData,
          logradouro: response.data.logradouro,
          bairro: response.data.bairro,
          cidade: response.data.localidade,
          uf: response.data.uf,
        });
      }
    } catch (error) {
      // Em caso de erro na requisição, exibe um alerta
      Alert.alert('Erro', 'Falha ao buscar o CEP.');
    }
  };

  // Função para validar e inserir um novo cadastro
  const inserirCadastro = () => {
    // Verifica se todos os campos obrigatórios foram preenchidos
    if (!formData.nome || !formData.celular || !formData.email || !formData.cep || !formData.numero) {
      Alert.alert('Erro', 'Todos os campos obrigatórios devem ser preenchidos.');
      return;
    }

    // Adiciona o novo cadastro ao array de cadastros
    setCadastros([...cadastros, formData]);

    // Limpa o formulário para permitir um novo cadastro
    setFormData({
      nome: '',
      celular: '',
      email: '',
      cep: '',
      logradouro: '',
      bairro: '',
      cidade: '',
      uf: '',
      numero: '',
      complemento: '',
    });
  };

  // Renderiza a interface do aplicativo
  return (
    <ScrollView style={styles.scroll}>
      <View style={styles.container}>
        {/* Imagem de logo */}
        <View style={styles.logoArea}>
          <Image source={{ uri: 'https://logvirtual.compesa.com.br:8443/svan/imagens/portal/icons/icone_novo_cliente.png' }} style={styles.logo} />
        </View>

        {/* Campos do formulário */}
        <TextInput placeholder="Nome" value={formData.nome} onChangeText={(text) => setFormData({ ...formData, nome: text })} style={styles.input} />
        <TextInput placeholder="Celular" value={formData.celular} onChangeText={(text) => setFormData({ ...formData, celular: text })} style={styles.input} keyboardType="phone-pad" />
        <TextInput placeholder="Email" value={formData.email} onChangeText={(text) => setFormData({ ...formData, email: text })} style={styles.input} keyboardType="email-address" />
        <TextInput placeholder="CEP" value={formData.cep} onChangeText={(text) => setFormData({ ...formData, cep: text })} style={styles.input} keyboardType="numeric" onBlur={buscarCep} />
        <TextInput placeholder="Logradouro" value={formData.logradouro} onChangeText={(text) => setFormData({ ...formData, logradouro: text })} style={styles.input} />
        <TextInput placeholder="Bairro" value={formData.bairro} onChangeText={(text) => setFormData({ ...formData, bairro: text })} style={styles.input} />
        <TextInput placeholder="Cidade" value={formData.cidade} onChangeText={(text) => setFormData({ ...formData, cidade: text })} style={styles.input} />
        <TextInput placeholder="UF" value={formData.uf} onChangeText={(text) => setFormData({ ...formData, uf: text })} style={styles.input} />
        <TextInput placeholder="Número" value={formData.numero} onChangeText={(text) => setFormData({ ...formData, numero: text })} style={styles.input} keyboardType="numeric" />
        <TextInput placeholder="Complemento" value={formData.complemento} onChangeText={(text) => setFormData({ ...formData, complemento: text })} style={styles.input} />

        {/* Botão para inserir dados na lista interna */}
        <TouchableOpacity style={styles.button} onPress={inserirCadastro}>
          <Text style={styles.buttonText}>Inserir</Text>
        </TouchableOpacity>
      </View>

      {/* Lista de cadastros exibidos na parte externa */}
      <View style={styles.viewArea}>
        {cadastros.map((cadastro, index) => (
          <View key={index} style={styles.card}>
            <Text style={{ fontWeight: 'bold' }}>Nome:</Text> <Text>{cadastro.nome}</Text>
            <Text style={{ fontWeight: 'bold' }}>Celular:</Text> <Text>{cadastro.celular}</Text>
            <Text style={{ fontWeight: 'bold' }}>Email:</Text> <Text>{cadastro.email}</Text>
            <Text style={{ fontWeight: 'bold' }}>CEP:</Text> <Text>{cadastro.cep}</Text>
            <Text style={{ fontWeight: 'bold' }}>Logradouro:</Text> <Text>{cadastro.logradouro}</Text>
            <Text style={{ fontWeight: 'bold' }}>Bairro:</Text> <Text>{cadastro.bairro}</Text>
            <Text style={{ fontWeight: 'bold' }}>Cidade:</Text> <Text>{cadastro.cidade}</Text>
            <Text style={{ fontWeight: 'bold' }}>UF:</Text> <Text>{cadastro.uf}</Text>
            <Text style={{ fontWeight: 'bold' }}>Número:</Text> <Text>{cadastro.numero}</Text>
            <Text style={{ fontWeight: 'bold' }}>Complemento:</Text> <Text>{cadastro.complemento}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
