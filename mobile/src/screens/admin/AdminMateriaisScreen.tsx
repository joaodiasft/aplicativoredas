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
import { adminAulasPorTurma, adminTurmasPicker } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';
import { codigoDaTurmaPick } from './adminTurmaPickers';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminMateriais'>;

const TODAS = '__todas__';

export function AdminMateriaisScreen(_props: Props) {
  const opcoesTurma = useMemo(() => [TODAS, ...adminTurmasPicker], []);
  const [turmaPick, setTurmaPick] = useState(opcoesTurma[0] ?? TODAS);
  const codigo = turmaPick === TODAS ? '' : codigoDaTurmaPick(turmaPick);
  const aulas = codigo ? adminAulasPorTurma[codigo] ?? [] : [];
  const [aulaId, setAulaId] = useState('');

  const [titulo, setTitulo] = useState('');
  const [descricao, setDescricao] = useState('');

  const aulaSel = useMemo(() => aulas.find((x) => x.id === aulaId), [aulas, aulaId]);

  function simularUpload() {
    const turmaTxt = turmaPick === TODAS ? 'Todas as turmas' : turmaPick;
    const aulaTxt =
      codigo && aulaSel ? `${aulaSel.data} — ${aulaSel.titulo}` : codigo ? '—' : 'Não aplicável (todas)';
    Alert.alert(
      'Material (demonstração)',
      `Arquivo simulado enviado.\n\n${titulo}\nTurma: ${turmaTxt}\nAula: ${aulaTxt}\n\n${descricao.slice(0, 200)}${descricao.length > 200 ? '…' : ''}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          Turma vincula o material a uma classe; deixe em &quot;Todas as turmas&quot; para publicar para todo o corpo
          discente. A aula é escolhida pelas datas cadastradas da turma.
        </Text>
        <Text style={s.label}>TURMA</Text>
        {opcoesTurma.map((t) => {
          const label = t === TODAS ? 'Todas as turmas' : t;
          return (
            <Pressable
              key={t}
              style={[styles.chip, turmaPick === t && styles.chipOn]}
              onPress={() => {
                setTurmaPick(t);
                const c = t === TODAS ? '' : codigoDaTurmaPick(t);
                const list = c ? adminAulasPorTurma[c] ?? [] : [];
                setAulaId(list[0]?.id ?? '');
              }}
            >
              <Text style={[styles.chipTxt, turmaPick === t && styles.chipTxtOn]}>{label}</Text>
            </Pressable>
          );
        })}

        {codigo ? (
          <>
            <Text style={s.label}>PARA QUAL AULA (DATA)</Text>
            {aulas.length === 0 ? (
              <Text style={s.helper}>Sem aulas mockadas para esta turma.</Text>
            ) : (
              aulas.map((au) => (
                <Pressable
                  key={au.id}
                  style={[styles.chip, aulaId === au.id && styles.chipOn]}
                  onPress={() => setAulaId(au.id)}
                >
                  <Text style={[styles.chipTxt, aulaId === au.id && styles.chipTxtOn]}>
                    {au.data} — {au.titulo}
                  </Text>
                </Pressable>
              ))
            )}
          </>
        ) : null}

        <Text style={s.label}>TÍTULO</Text>
        <TextInput style={s.input} value={titulo} onChangeText={setTitulo} placeholder="Nome do material" />
        <Text style={s.label}>DESCRIÇÃO / LINK</Text>
        <TextInput
          style={[s.input, s.inputMultiline]}
          value={descricao}
          onChangeText={setDescricao}
          multiline
          placeholder="Resumo ou URL do drive"
        />
        <Pressable style={s.btnSecondary} onPress={() => Alert.alert('Arquivo', 'Seletor de arquivo — integração futura.')}>
          <Text style={s.btnSecondaryTxt}>Escolher arquivo do dispositivo</Text>
        </Pressable>
        <Pressable style={s.btnPrimary} onPress={simularUpload}>
          <Text style={s.btnPrimaryTxt}>Publicar material</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: adminTheme.border,
    backgroundColor: adminTheme.bgCard,
    marginBottom: 8,
  },
  chipOn: { borderColor: adminTheme.accent, backgroundColor: adminTheme.chip },
  chipTxt: { fontSize: 14, color: adminTheme.textSecondary },
  chipTxtOn: { fontWeight: '700', color: adminTheme.accent },
});
