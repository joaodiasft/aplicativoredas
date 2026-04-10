import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  adminTurmasPicker,
  gerarMatriculaAluno,
  previewProximaMatricula,
} from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';
import { adminFormStyles as s } from './adminFormStyles';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminCadastroAluno'>;

export function AdminCadastroAlunoScreen(_props: Props) {
  const [previewMat, setPreviewMat] = useState(previewProximaMatricula);

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  const [turma1, setTurma1] = useState(adminTurmasPicker[0] ?? '');
  const [valorPadrao1, setValorPadrao1] = useState('180,00');
  const [mensalidade1, setMensalidade1] = useState('180,00');
  const [bolsa1, setBolsa1] = useState('0');

  const [segundaTurma, setSegundaTurma] = useState(false);
  const [turma2, setTurma2] = useState(adminTurmasPicker[1] ?? adminTurmasPicker[0] ?? '');
  const [valorPadrao2, setValorPadrao2] = useState('165,00');
  const [mensalidade2, setMensalidade2] = useState('165,00');
  const [bolsa2, setBolsa2] = useState('10');

  const [temTaxaMatricula, setTemTaxaMatricula] = useState(true);
  const [valorTaxa, setValorTaxa] = useState('350,00');

  const [emailApp, setEmailApp] = useState('');
  const [senhaApp, setSenhaApp] = useState('');

  const [sofiaEmail, setSofiaEmail] = useState('');
  const [sofiaSenha, setSofiaSenha] = useState('');
  const [naEmail, setNaEmail] = useState('');
  const [naSenha, setNaSenha] = useState('');

  function salvar() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Informe o nome do aluno.');
      return;
    }
    if (temTaxaMatricula) {
      const v = valorTaxa.replace(/\s/g, '');
      if (!v || v === '0' || v === '0,00' || v === '0.00') {
        Alert.alert('Taxa de matrícula', 'Com taxa ativa, informe um valor maior que zero.');
        return;
      }
    }
    const matricula = gerarMatriculaAluno();
    setPreviewMat(previewProximaMatricula());
    const t2 = segundaTurma ? `\nTurma 2: ${turma2}\n  Padrão R$ ${valorPadrao2} · Mens. R$ ${mensalidade2} · Bolsa ${bolsa2}%` : '';
    Alert.alert(
      'Cadastro (demonstração)',
      `Matrícula gerada: ${matricula}\n${nome}\nTel: ${telefone || '—'}\n\nTurma 1: ${turma1}\n  Padrão R$ ${valorPadrao1} · Mens. R$ ${mensalidade1} · Bolsa ${bolsa1}%${t2}\n\nTaxa matrícula: ${temTaxaMatricula ? `Sim — R$ ${valorTaxa}` : 'Não (R$ 0,00)'}\n\nApp: ${emailApp || '—'}\nSofia: ${sofiaEmail || '—'}\nNaCorreção: ${naEmail || '—'}`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          A matrícula é gerada ao salvar (ex.: R0001). Campos de integração usam dados mock até o backend estar
          disponível.
        </Text>

        <View style={s.cardBox}>
          <Text style={s.label}>PRÓXIMA MATRÍCULA (PRÉVIA)</Text>
          <Text style={{ fontSize: 20, fontWeight: '800', color: colors.primary }}>{previewMat}</Text>
        </View>

        <Text style={s.sectionTitle}>Dados gerais</Text>
        <Text style={s.label}>NOME COMPLETO</Text>
        <TextInput style={s.input} value={nome} onChangeText={setNome} placeholder="Nome do aluno" />
        <Text style={s.label}>TELEFONE</Text>
        <TextInput
          style={s.input}
          value={telefone}
          onChangeText={setTelefone}
          keyboardType="phone-pad"
          placeholder="(00) 00000-0000"
        />

        <Text style={s.sectionTitle}>Turma 1</Text>
        <Text style={s.label}>TURMA</Text>
        {adminTurmasPicker.map((t) => (
          <Pressable
            key={t}
            style={[
              s.cardBox,
              { paddingVertical: 12, marginBottom: 8 },
              turma1 === t && { borderColor: colors.primary, backgroundColor: colors.primarySoft },
            ]}
            onPress={() => setTurma1(t)}
          >
            <Text style={{ fontSize: 14, fontWeight: turma1 === t ? '700' : '500', color: colors.text }}>{t}</Text>
          </Pressable>
        ))}
        <Text style={s.label}>VALOR PADRÃO (R$)</Text>
        <TextInput style={s.input} value={valorPadrao1} onChangeText={setValorPadrao1} keyboardType="decimal-pad" />
        <Text style={s.label}>MENSALIDADE (R$)</Text>
        <TextInput style={s.input} value={mensalidade1} onChangeText={setMensalidade1} keyboardType="decimal-pad" />
        <Text style={s.label}>BOLSA (%)</Text>
        <TextInput style={s.input} value={bolsa1} onChangeText={setBolsa1} keyboardType="decimal-pad" placeholder="0" />

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text, flex: 1 }}>Segunda turma</Text>
          <Switch
            value={segundaTurma}
            onValueChange={setSegundaTurma}
            trackColor={{ false: colors.borderLight, true: colors.primarySoft2 }}
            thumbColor={colors.white}
          />
        </View>
        {segundaTurma ? (
          <>
            <Text style={s.sectionTitle}>Turma 2</Text>
            <Text style={s.label}>TURMA</Text>
            {adminTurmasPicker.map((t) => (
              <Pressable
                key={`2-${t}`}
                style={[
                  s.cardBox,
                  { paddingVertical: 12, marginBottom: 8 },
                  turma2 === t && { borderColor: colors.primary, backgroundColor: colors.primarySoft },
                ]}
                onPress={() => setTurma2(t)}
              >
                <Text style={{ fontSize: 14, fontWeight: turma2 === t ? '700' : '500', color: colors.text }}>{t}</Text>
              </Pressable>
            ))}
            <Text style={s.label}>VALOR PADRÃO (R$)</Text>
            <TextInput style={s.input} value={valorPadrao2} onChangeText={setValorPadrao2} keyboardType="decimal-pad" />
            <Text style={s.label}>MENSALIDADE (R$)</Text>
            <TextInput
              style={s.input}
              value={mensalidade2}
              onChangeText={setMensalidade2}
              keyboardType="decimal-pad"
            />
            <Text style={s.label}>BOLSA (%)</Text>
            <TextInput style={s.input} value={bolsa2} onChangeText={setBolsa2} keyboardType="decimal-pad" />
          </>
        ) : null}

        <Text style={s.sectionTitle}>Taxa de matrícula</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <Text style={{ fontSize: 15, fontWeight: '700', color: colors.text, flex: 1 }}>Cobra taxa de matrícula?</Text>
          <Switch
            value={temTaxaMatricula}
            onValueChange={(v) => {
              setTemTaxaMatricula(v);
              if (!v) setValorTaxa('0,00');
            }}
            trackColor={{ false: colors.borderLight, true: colors.primarySoft2 }}
            thumbColor={colors.white}
          />
        </View>
        <Text style={s.label}>VALOR DA TAXA (R$)</Text>
        <TextInput
          style={[s.input, !temTaxaMatricula && { opacity: 0.55 }]}
          value={temTaxaMatricula ? valorTaxa : '0,00'}
          onChangeText={setValorTaxa}
          keyboardType="decimal-pad"
          editable={temTaxaMatricula}
          placeholder={temTaxaMatricula ? '350,00' : '0,00'}
        />
        {!temTaxaMatricula ? <Text style={s.helper}>Sem taxa: valor fixo em R$ 0,00.</Text> : null}

        <Text style={s.sectionTitle}>Login no aplicativo</Text>
        <Text style={s.label}>E-MAIL</Text>
        <TextInput
          style={s.input}
          value={emailApp}
          onChangeText={setEmailApp}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="aluno@exemplo.com"
        />
        <Text style={s.label}>SENHA</Text>
        <TextInput
          style={s.input}
          value={senhaApp}
          onChangeText={setSenhaApp}
          secureTextEntry
          placeholder="Senha inicial"
        />

        <Text style={s.sectionTitle}>Outras plataformas — redação</Text>
        <Text style={s.helper}>Sofia e NaCorreção (credenciais para acesso do aluno).</Text>
        <Text style={s.label}>SOFIA — E-MAIL</Text>
        <TextInput
          style={s.input}
          value={sofiaEmail}
          onChangeText={setSofiaEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={s.label}>SOFIA — SENHA</Text>
        <TextInput style={s.input} value={sofiaSenha} onChangeText={setSofiaSenha} secureTextEntry />
        <Text style={s.label}>NACORREÇÃO — E-MAIL</Text>
        <TextInput
          style={s.input}
          value={naEmail}
          onChangeText={setNaEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <Text style={s.label}>NACORREÇÃO — SENHA</Text>
        <TextInput style={s.input} value={naSenha} onChangeText={setNaSenha} secureTextEntry />

        <Pressable style={s.btnPrimary} onPress={salvar}>
          <Text style={s.btnPrimaryTxt}>Salvar cadastro</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
