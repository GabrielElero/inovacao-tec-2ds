
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [novaTarefa, setNovaTarefa] = useState('');
  const [filtro, setFiltro] = useState('todas');

  // Adicionar tarefa
  const adicionarTarefa = () => {
    if (novaTarefa.trim() === '') return;

    const item = {
      id: Date.now().toString(),
      texto: novaTarefa,
      concluida: false,
      prioridade: 'alta',
    };

    setTarefas([...tarefas, item]);
    setNovaTarefa('');
  };

  // Concluir ou reabrir tarefa
  const alternarTarefa = (id) => {
    setTarefas(
      tarefas.map((t) =>
        t.id === id
          ? { ...t, concluida: !t.concluida }
          : t
      )
    );
  };

  // Remover tarefa
  const removerTarefa = (id) => {
    setTarefas(tarefas.filter((t) => t.id !== id));
  };

  // Lógica do filtro
  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === 'pendentes') return !t.concluida;
    if (filtro === 'concluidas') return t.concluida;
    return true;
  });

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>Minhas Tarefas</Text>
      <Text style={styles.subtitulo}>
        Organize suas atividades!
      </Text>

      {/* Campo para adicionar tarefas */}
      <View style={styles.adicionarContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa..."
          value={novaTarefa}
          onChangeText={setNovaTarefa}
        />

        <TouchableOpacity
          style={styles.botaoAdicionar}
          onPress={adicionarTarefa}
        >
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>

      {/* Botões de filtro */}
      <View style={styles.filtroContainer}>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === 'todas' && styles.filtroAtivo
          ]}
          onPress={() => setFiltro('todas')}
        >
          <Text style={[
            styles.textoFiltro,
            filtro === 'todas' && styles.textoFiltroAtivo
          ]}>
            Todas
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === 'pendentes' && styles.filtroAtivo
          ]}
          onPress={() => setFiltro('pendentes')}
        >
          <Text style={[
            styles.textoFiltro,
            filtro === 'pendentes' && styles.textoFiltroAtivo
          ]}>
            Pendentes
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.botaoFiltro,
            filtro === 'concluidas' && styles.filtroAtivo
          ]}
          onPress={() => setFiltro('concluidas')}
        >
          <Text style={[
            styles.textoFiltro,
            filtro === 'concluidas' && styles.textoFiltroAtivo
          ]}>
            Concluídas
          </Text>
        </TouchableOpacity>

      </View>

      {/* Lista de tarefas */}
      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhuma tarefa encontrada.
          </Text>
        }
        renderItem={({ item }) => (
          <View
            style={[
              styles.cardTarefa,
              {
                borderLeftColor:
                  item.prioridade === 'alta'
                    ? '#EF4444'
                    : '#2563EB'
              }
            ]}
          >

            <TouchableOpacity
              style={styles.areaTarefa}
              onPress={() => alternarTarefa(item.id)}
            >
              <Text style={[
                styles.textoTarefa,
                item.concluida && styles.tarefaConcluida
              ]}>
                {item.concluida ? '✓ ' : '○ '}
                {item.texto}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoRemover}>✕</Text>
            </TouchableOpacity>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  subtitulo: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 25,
  },

  adicionarContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 10,
    fontSize: 15,
  },

  botaoAdicionar: {
    backgroundColor: '#2563EB',
    marginLeft: 10,
    width: 48,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },

  filtroContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },

  botaoFiltro: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#E2E8F0',
  },

  filtroAtivo: {
    backgroundColor: '#2563EB',
  },

  textoFiltro: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#64748B',
  },

  textoFiltroAtivo: {
    color: '#FFFFFF',
  },

  cardTarefa: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    borderLeftWidth: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  areaTarefa: {
    flex: 1,
  },

  textoTarefa: {
    fontSize: 16,
    color: '#1E293B',
  },

  tarefaConcluida: {
    textDecorationLine: 'line-through',
    color: '#94A3B8',
  },

  textoRemover: {
    fontSize: 18,
    paddingLeft: 10,
    color: '#EF4444',
  },

  vazio: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 30,
    fontSize: 15,
  },
});
