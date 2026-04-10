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
import { adminAlunosLista } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminFinanceiroPassado'>;

type TipoFin = 'mensalidade' | 'taxa_matricula';

export function AdminFinanceiroPassadoScreen(_props: Props) {
  const [alunoId, setAlunoId] = useState(adminAlunosLista[0]?.id ?? '');
  const aluno = useMemo(() => adminAlunosLista.find((a) => a.id === alunoId), [alunoId]);
  const [mes, setMes] = useState('03');
  const [ano, setAno] = useState('2026');
  const [tipo, setTipo] = useState<TipoFin>('mensalidade');
  const [valor, setValor] = useState('');
  const [obs, setObs] = useState('');

  function aplicarValorSugerido() {
    if (!aluno) return;
    if (tipo === 'mensalidade') setValor(aluno.fin.mensalidadePadrao);
    else setValor(aluno.fin.temTaxaMatricula ? aluno.fin.taxaMatricula : '');
  }

  function salvar() {
    if (!aluno) {
      Alert.alert('Atenção', 'Selecione um aluno.');
      return;
    }
    Alert.alert(
      'Histórico financeiro (demonstração)',
      `Aluno: ${aluno.nome} (${aluno.matricula})\nCompetência: ${mes}/${ano}\nTipo: ${tipo === 'mensalidade' ? 'Mensalidade' : 'Taxa de matrícula'}\nValor: R$ ${valor || '—'}\nObs.: ${obs || '—'}\n\nRegistro incluído no histórico retroativo.`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          Use para lançar valores em meses já encerrados, mantendo o histórico consistente para relatórios.
        </Text>

        <Text style={s.label}>ALUNO</Text>
        {adminAlunosLista.map((a) => (
          <Pressable
            key={a.id}
            style={[styles.chip, alunoId === a.id && styles.chipOn]}
            onPress={() => {
              setAlunoId(a.id);
              setTipo('mensalidade');
              setValor(a.fin.mensalidadePadrao);
            }}
          >
            <Text style={[styles.chipTxt, alunoId === a.id && styles.chipTxtOn]}>
              {a.matricula} — {a.nome}
            </Text>
          </Pressable>
        ))}

        <Text style={s.sectionTitle}>Competência (passada)</Text>
        <Text style={s.label}>MÊS (MM)</Text>
        <TextInput style={s.input} value={mes} onChangeText={setMes} keyboardType="number-pad" maxLength={2} placeholder="01–12" />
        <Text style={s.label}>ANO (AAAA)</Text>
        <TextInput style={s.input} value={ano} onChangeText={setAno} keyboardType="number-pad" maxLength={4} />

        <Text style={s.label}>TIPO</Text>
        <View style={styles.rowTipo}>
          {(
            [
              { k: 'mensalidade' as const, lab: 'Mensalidade' },
              { k: 'taxa_matricula' as const, lab: 'Taxa de matrícula' },
            ] as const
          ).map(({ k, lab }) => (
            <Pressable
              key={k}
              style={[styles.tipoBtn, tipo === k && styles.tipoBtnOn]}
              onPress={() => {
                setTipo(k);
                if (aluno) {
                  if (k === 'mensalidade') setValor(aluno.fin.mensalidadePadrao);
                  else setValor(aluno.fin.temTaxaMatricula ? aluno.fin.taxaMatricula : '');
                }
              }}
            >
              <Text style={[styles.tipoBtnTxt, tipo === k && styles.tipoBtnTxtOn]}>{lab}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable style={s.btnSecondary} onPress={aplicarValorSugerido}>
          <Text style={s.btnSecondaryTxt}>Preencher valor sugerido do cadastro</Text>
        </Pressable>

        <Text style={s.label}>VALOR (R$)</Text>
        <TextInput style={s.input} value={valor} onChangeText={setValor} keyboardType="decimal-pad" placeholder="0,00" />

        <Text style={s.label}>OBSERVAÇÃO (OPCIONAL)</Text>
        <TextInput
          style={[s.input, s.inputMultiline]}
          value={obs}
          onChangeText={setObs}
          multiline
          placeholder="Nota interna sobre o lançamento retroativo"
        />

        <Pressable style={s.btnPrimary} onPress={salvar}>
          <Text style={s.btnPrimaryTxt}>Gravar no histórico</Text>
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
  rowTipo: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  tipoBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: adminTheme.border,
    alignItems: 'center',
    backgroundColor: adminTheme.bgCard,
  },
  tipoBtnOn: { borderColor: adminTheme.accent, backgroundColor: adminTheme.chip },
  tipoBtnTxt: { fontSize: 13, fontWeight: '600', color: adminTheme.textSecondary },
  tipoBtnTxtOn: { color: adminTheme.accent },
});
