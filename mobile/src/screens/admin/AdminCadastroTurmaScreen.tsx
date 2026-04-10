import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { gerarCodigoTurma, previewProximoCodigoTurma } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';
import { adminFormStyles as s } from './adminFormStyles';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminCadastroTurma'>;

export function AdminCadastroTurmaScreen(_props: Props) {
  const [previewCod, setPreviewCod] = useState(previewProximoCodigoTurma);

  const [nome, setNome] = useState('');
  const [nomenclatura, setNomenclatura] = useState('');
  const [vagas, setVagas] = useState('');
  const [horario, setHorario] = useState('');
  const [prof1, setProf1] = useState('');
  const [prof2, setProf2] = useState('');
  const [prof3, setProf3] = useState('');

  function salvar() {
    if (!nome.trim()) {
      Alert.alert('Atenção', 'Informe o nome da turma.');
      return;
    }
    if (!prof1.trim()) {
      Alert.alert('Atenção', 'Informe ao menos um professor responsável.');
      return;
    }
    const codigo = gerarCodigoTurma();
    setPreviewCod(previewProximoCodigoTurma());
    const extras = [prof2, prof3].filter((p) => p.trim()).length;
    Alert.alert(
      'Turma criada (demonstração)',
      `Código gerado: ${codigo}\n${nome}\nNomenclatura: ${nomenclatura || '—'}\nVagas: ${vagas || '—'}\nHorário: ${horario || '—'}\n\nResponsáveis: ${prof1}${prof2.trim() ? `, ${prof2}` : ''}${prof3.trim() ? `, ${prof3}` : ''}\n(${1 + extras} docente(s))`
    );
  }

  return (
    <KeyboardAvoidingView
      style={s.scroll}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
        <Text style={s.hint}>
          O código interno é gerado ao salvar. É obrigatório ao menos um professor; você pode cadastrar até três.
        </Text>

        <View style={s.cardBox}>
          <Text style={s.label}>PRÓXIMO CÓDIGO (PRÉVIA)</Text>
          <Text style={{ fontSize: 18, fontWeight: '800', color: colors.primary }}>{previewCod}</Text>
        </View>

        <Text style={s.label}>NOME DA TURMA</Text>
        <TextInput style={s.input} value={nome} onChangeText={setNome} placeholder="Ex.: Redação — Manhã intensivo" />

        <Text style={s.label}>NOMENCLATURA</Text>
        <TextInput
          style={s.input}
          value={nomenclatura}
          onChangeText={setNomenclatura}
          placeholder="Ex.: RED-MAN-INT-D"
          autoCapitalize="characters"
        />

        <Text style={s.label}>QUANTIDADE / VAGAS POR TURMA</Text>
        <TextInput style={s.input} value={vagas} onChangeText={setVagas} keyboardType="number-pad" placeholder="24" />

        <Text style={s.label}>HORÁRIO</Text>
        <TextInput
          style={s.input}
          value={horario}
          onChangeText={setHorario}
          placeholder="Ex.: Seg/Qua/Sex · 10h–12h"
        />

        <Text style={s.sectionTitle}>Professores responsáveis (1 a 3)</Text>
        <Text style={s.label}>PROFESSOR(A) 1 — OBRIGATÓRIO</Text>
        <TextInput style={s.input} value={prof1} onChangeText={setProf1} placeholder="Nome completo" />
        <Text style={s.label}>PROFESSOR(A) 2 (OPCIONAL)</Text>
        <TextInput style={s.input} value={prof2} onChangeText={setProf2} placeholder="Opcional" />
        <Text style={s.label}>PROFESSOR(A) 3 (OPCIONAL)</Text>
        <TextInput style={s.input} value={prof3} onChangeText={setProf3} placeholder="Opcional" />

        <Pressable style={s.btnPrimary} onPress={salvar}>
          <Text style={s.btnPrimaryTxt}>Criar turma</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
