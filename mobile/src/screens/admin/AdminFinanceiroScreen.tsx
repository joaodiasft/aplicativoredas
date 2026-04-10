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
  adminAlunosLista,
  calcularProximoVencimentoPadrao,
} from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { adminFormStyles as s } from './adminFormStyles';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminFinanceiro'>;

type TipoFin = 'mensalidade' | 'taxa_matricula';

export function AdminFinanceiroScreen(_props: Props) {
  const [alunoId, setAlunoId] = useState(adminAlunosLista[0]?.id ?? '');
  const aluno = useMemo(() => adminAlunosLista.find((a) => a.id === alunoId), [alunoId]);

  const [tipo, setTipo] = useState<TipoFin>('mensalidade');
  const [valor, setValor] = useState(adminAlunosLista[0]?.fin.mensalidadePadrao ?? '');
  const [dataPagamento, setDataPagamento] = useState('');

  const proximoVencimento = useMemo(
    () => (dataPagamento.trim() ? calcularProximoVencimentoPadrao(dataPagamento) : '—'),
    [dataPagamento]
  );

  function aoEscolherAluno(id: string) {
    setAlunoId(id);
    const a = adminAlunosLista.find((x) => x.id === id);
    if (!a) return;
    if (tipo === 'mensalidade') setValor(a.fin.mensalidadePadrao);
    else setValor(a.fin.temTaxaMatricula ? a.fin.taxaMatricula : '');
  }

  function aoEscolherTipo(k: TipoFin) {
    setTipo(k);
    if (!aluno) return;
    if (k === 'mensalidade') setValor(aluno.fin.mensalidadePadrao);
    else setValor(aluno.fin.temTaxaMatricula ? aluno.fin.taxaMatricula : '');
  }

  function lancar() {
    if (!aluno) {
      Alert.alert('Atenção', 'Selecione um aluno.');
      return;
    }
    if (tipo === 'taxa_matricula' && !aluno.fin.temTaxaMatricula) {
      Alert.alert('Taxa de matrícula', 'Este aluno não possui taxa de matrícula no cadastro.');
      return;
    }
    Alert.alert(
      'Lançamento (demonstração)',
      `Aluno: ${aluno.nome} (${aluno.matricula})\n${tipo === 'mensalidade' ? 'Mensalidade' : 'Taxa de matrícula'} — R$ ${valor}\nData pagamento: ${dataPagamento || '—'}\nPróximo vencimento (padrão dia 10): ${proximoVencimento}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          Selecione o aluno no sistema. O valor sugere o cadastro conforme o tipo. A data de pagamento define o próximo
          vencimento no dia 10 do mês seguinte.
        </Text>

        <Text style={s.label}>ALUNO</Text>
        {adminAlunosLista.map((a) => (
          <Pressable
            key={a.id}
            style={[styles.chip, alunoId === a.id && styles.chipOn]}
            onPress={() => aoEscolherAluno(a.id)}
          >
            <Text style={[styles.chipTxt, alunoId === a.id && styles.chipTxtOn]}>
              {a.matricula} — {a.nome}
            </Text>
            <Text style={styles.chipSub}>{a.turmas.join(' · ')}</Text>
          </Pressable>
        ))}

        <Text style={s.label}>TIPO</Text>
        <View style={styles.rowTipo}>
          <Pressable
            style={[styles.tipoBtn, tipo === 'mensalidade' && styles.tipoBtnOn]}
            onPress={() => aoEscolherTipo('mensalidade')}
          >
            <Text style={[styles.tipoBtnTxt, tipo === 'mensalidade' && styles.tipoBtnTxtOn]}>Mensalidade</Text>
          </Pressable>
          <Pressable
            style={[styles.tipoBtn, tipo === 'taxa_matricula' && styles.tipoBtnOn]}
            onPress={() => aoEscolherTipo('taxa_matricula')}
          >
            <Text style={[styles.tipoBtnTxt, tipo === 'taxa_matricula' && styles.tipoBtnTxtOn]}>
              Taxa de matrícula
            </Text>
          </Pressable>
        </View>

        <Text style={s.label}>VALOR (R$) — AJUSTÁVEL</Text>
        <TextInput style={s.input} value={valor} onChangeText={setValor} keyboardType="decimal-pad" placeholder="0,00" />

        <Text style={s.label}>DATA DE PAGAMENTO</Text>
        <TextInput
          style={s.input}
          value={dataPagamento}
          onChangeText={setDataPagamento}
          placeholder="DD/MM/AAAA"
        />

        <View style={s.cardBox}>
          <Text style={s.label}>PRÓXIMO VENCIMENTO (PADRÃO)</Text>
          <Text style={styles.venc}>{proximoVencimento}</Text>
          <Text style={s.helper}>Regra demo: sempre o dia 10 do mês seguinte à data de pagamento informada.</Text>
        </View>

        <Pressable style={s.btnPrimary} onPress={lancar}>
          <Text style={s.btnPrimaryTxt}>Lançar no financeiro</Text>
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
  chipTxt: { fontSize: 14, fontWeight: '600', color: adminTheme.textSecondary },
  chipTxtOn: { fontWeight: '700', color: adminTheme.accent },
  chipSub: { fontSize: 12, color: adminTheme.textSecondary, marginTop: 4 },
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
  venc: { fontSize: 22, fontWeight: '800', color: adminTheme.accent },
});
