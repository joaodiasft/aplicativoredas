import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  adminTurmasPicker,
  alunosPorTurmaCodigo,
} from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';
import { codigoDaTurmaPick } from './adminTurmaPickers';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminFrequencia'>;

type EstadoFreq = 'P' | 'F' | 'J';

export function AdminFrequenciaScreen(_props: Props) {
  const [turmaPick, setTurmaPick] = useState(adminTurmasPicker[0] ?? '');
  const codigo = useMemo(() => codigoDaTurmaPick(turmaPick), [turmaPick]);
  const alunos = useMemo(() => alunosPorTurmaCodigo(codigo), [codigo]);
  const [data, setData] = useState('');
  const [mapa, setMapa] = useState<Record<string, EstadoFreq>>({});

  function setEstado(id: string, e: EstadoFreq) {
    setMapa((prev) => ({ ...prev, [id]: e }));
  }

  function registrar() {
    const linhas = alunos.map((a) => `${a.nome}: ${mapa[a.id] ?? '—'}`);
    Alert.alert(
      'Frequência registrada (demonstração)',
      `${turmaPick}\nData: ${data || '—'}\n\n${linhas.join('\n')}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          P: presente · F: faltou · J: justificada. Toque em cada aluno para marcar o status da aula.
        </Text>
        <Text style={s.label}>TURMA</Text>
        {adminTurmasPicker.map((t) => (
          <Pressable
            key={t}
            style={[styles.turmaChip, turmaPick === t && styles.turmaChipOn]}
            onPress={() => setTurmaPick(t)}
          >
            <Text style={[styles.turmaChipTxt, turmaPick === t && styles.turmaChipTxtOn]}>{t}</Text>
          </Pressable>
        ))}
        <Text style={s.label}>DATA DA AULA</Text>
        <TextInput style={s.input} value={data} onChangeText={setData} placeholder="DD/MM/AAAA" />

        <Text style={s.sectionTitle}>Lista de alunos</Text>
        {alunos.length === 0 ? (
          <Text style={s.helper}>Nenhum aluno vinculado a esta turma no mock.</Text>
        ) : (
          alunos.map((a) => (
            <View key={a.id} style={styles.linha}>
              <Text style={styles.nomeAluno} numberOfLines={2}>
                {a.nome}
              </Text>
              <View style={styles.botoes}>
                {(['P', 'F', 'J'] as const).map((e) => (
                  <Pressable
                    key={e}
                    style={[styles.mini, mapa[a.id] === e && styles.miniOn]}
                    onPress={() => setEstado(a.id, e)}
                  >
                    <Text style={[styles.miniTxt, mapa[a.id] === e && styles.miniTxtOn]}>{e}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))
        )}

        <Pressable style={s.btnPrimary} onPress={registrar}>
          <Text style={s.btnPrimaryTxt}>Registrar chamada</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  turmaChip: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: adminTheme.border,
    backgroundColor: adminTheme.bgCard,
    marginBottom: 8,
  },
  turmaChipOn: {
    borderColor: adminTheme.accent,
    backgroundColor: adminTheme.chip,
  },
  turmaChipTxt: { fontSize: 14, color: adminTheme.textSecondary },
  turmaChipTxtOn: { fontWeight: '700', color: adminTheme.accent },
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: adminTheme.borderLight,
    gap: 8,
  },
  nomeAluno: { flex: 1, fontSize: 14, fontWeight: '600', color: adminTheme.text },
  botoes: { flexDirection: 'row', gap: 6 },
  mini: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: adminTheme.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: adminTheme.bgCard,
  },
  miniOn: { borderColor: adminTheme.accent, backgroundColor: adminTheme.chip },
  miniTxt: { fontSize: 13, fontWeight: '700', color: adminTheme.textSecondary },
  miniTxtOn: { color: adminTheme.accent },
});
