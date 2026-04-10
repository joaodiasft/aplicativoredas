import { useEffect, useMemo, useState } from 'react';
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
import { adminAulasPorTurma, adminTurmasPicker } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';
import { codigoDaTurmaPick } from './adminTurmaPickers';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminAvisoAula'>;

export function AdminAvisoAulaScreen(_props: Props) {
  const [turmaPick, setTurmaPick] = useState(adminTurmasPicker[0] ?? '');
  const codigo = useMemo(() => codigoDaTurmaPick(turmaPick), [turmaPick]);
  const aulas = adminAulasPorTurma[codigo] ?? [];
  const [aulaId, setAulaId] = useState('');
  const aulaSel = useMemo(() => aulas.find((x) => x.id === aulaId), [aulas, aulaId]);

  useEffect(() => {
    const list = adminAulasPorTurma[codigo] ?? [];
    setAulaId(list[0]?.id ?? '');
  }, [codigo]);

  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');

  function publicar() {
    Alert.alert(
      'Aviso de aula (demonstração)',
      `${titulo}\n\nTurma: ${turmaPick}\nAula: ${aulaSel ? `${aulaSel.data} — ${aulaSel.titulo}` : '—'}\n\n${mensagem.slice(0, 160)}${mensagem.length > 160 ? '…' : ''}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          Comunique mudanças de sala, lembrete de material ou adiamento vinculados a uma aula específica.
        </Text>

        <Text style={s.label}>TURMA</Text>
        {adminTurmasPicker.map((t) => (
          <Pressable
            key={t}
            style={[styles.opt, turmaPick === t && styles.optOn]}
            onPress={() => setTurmaPick(t)}
          >
            <Text style={[styles.optTxt, turmaPick === t && styles.optTxtOn]}>{t}</Text>
          </Pressable>
        ))}

        <Text style={s.label}>AULA (DATA)</Text>
        {aulas.length === 0 ? (
          <Text style={s.helper}>Sem aulas mockadas para esta turma.</Text>
        ) : (
          aulas.map((au) => (
            <Pressable
              key={au.id}
              style={[styles.opt, aulaId === au.id && styles.optOn]}
              onPress={() => setAulaId(au.id)}
            >
              <Text style={[styles.optTxt, aulaId === au.id && styles.optTxtOn]}>
                {au.data} — {au.titulo}
              </Text>
            </Pressable>
          ))
        )}

        <Text style={s.label}>TÍTULO</Text>
        <TextInput style={s.input} value={titulo} onChangeText={setTitulo} placeholder="Ex.: Troca de sala — aula de hoje" />

        <Text style={s.label}>MENSAGEM</Text>
        <TextInput
          style={[s.input, s.inputMultiline]}
          value={mensagem}
          onChangeText={setMensagem}
          multiline
          placeholder="Detalhes para alunos da turma nesta data..."
        />

        <Pressable style={s.btnPrimary} onPress={publicar}>
          <Text style={s.btnPrimaryTxt}>Enviar aviso de aula</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  opt: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: adminTheme.border,
    marginBottom: 8,
    backgroundColor: adminTheme.bgCard,
  },
  optOn: { borderColor: adminTheme.accent, backgroundColor: adminTheme.chip },
  optTxt: { fontSize: 14, color: adminTheme.textSecondary },
  optTxtOn: { fontWeight: '700', color: adminTheme.accent },
});
