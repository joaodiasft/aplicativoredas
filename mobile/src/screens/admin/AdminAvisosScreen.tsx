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
import { adminTurmasPicker } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminAvisos'>;

type PublicoAlvo = 'todos' | 'turmas' | 'professores';

export function AdminAvisosScreen(_props: Props) {
  const [titulo, setTitulo] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [publico, setPublico] = useState<PublicoAlvo>('todos');
  const [turmasSel, setTurmasSel] = useState<string[]>([]);

  const opcoesPublico = useMemo(
    () =>
      [
        { k: 'todos' as const, lab: 'Todos os alunos' },
        { k: 'turmas' as const, lab: 'Turmas específicas (até 3)' },
        { k: 'professores' as const, lab: 'Apenas professores' },
      ] as const,
    []
  );

  function toggleTurma(t: string) {
    setTurmasSel((prev) => {
      if (prev.includes(t)) return prev.filter((x) => x !== t);
      if (prev.length >= 3) return prev;
      return [...prev, t];
    });
  }

  function publicar() {
    if (publico === 'turmas' && turmasSel.length === 0) {
      Alert.alert('Turmas', 'Selecione ao menos uma turma (até três).');
      return;
    }
    const pub =
      publico === 'todos'
        ? 'Todos os alunos'
        : publico === 'professores'
          ? 'Apenas professores'
          : `Turmas: ${turmasSel.join('; ')}`;
    Alert.alert(
      'Aviso publicado (demonstração)',
      `${titulo}\n\nPúblico: ${pub}\n\n${mensagem.slice(0, 120)}${mensagem.length > 120 ? '…' : ''}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          Comunicados aparecem no app dos alunos e no mural interno. Para turmas específicas, escolha até três ofertas.
        </Text>
        <Text style={s.label}>TÍTULO DO AVISO</Text>
        <TextInput style={s.input} value={titulo} onChangeText={setTitulo} placeholder="Ex.: Simulado nacional" />
        <Text style={s.label}>PÚBLICO</Text>
        {opcoesPublico.map(({ k, lab }) => (
          <Pressable
            key={k}
            style={[styles.opt, publico === k && styles.optOn]}
            onPress={() => setPublico(k)}
          >
            <Text style={[styles.optTxt, publico === k && styles.optTxtOn]}>{lab}</Text>
          </Pressable>
        ))}

        {publico === 'turmas' ? (
          <>
            <Text style={s.helper}>Toque para marcar/desmarcar (máx. 3).</Text>
            {adminTurmasPicker.map((t) => {
              const on = turmasSel.includes(t);
              return (
                <Pressable
                  key={t}
                  style={[styles.opt, on && styles.optOn]}
                  onPress={() => toggleTurma(t)}
                >
                  <Text style={[styles.optTxt, on && styles.optTxtOn]}>{t}</Text>
                </Pressable>
              );
            })}
          </>
        ) : null}

        <Text style={s.label}>MENSAGEM OU AVISO</Text>
        <TextInput
          style={[s.input, s.inputMultiline]}
          value={mensagem}
          onChangeText={setMensagem}
          multiline
          placeholder="Texto completo do comunicado..."
        />
        <Pressable style={s.btnPrimary} onPress={publicar}>
          <Text style={s.btnPrimaryTxt}>Publicar aviso</Text>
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
