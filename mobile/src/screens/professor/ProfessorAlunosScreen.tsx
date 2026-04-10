import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  filtrarAlunosProfessor,
  professorPerfilDemo,
} from '../../mocks/professorMock';
import type { ProfessorTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<ProfessorTabParamList, 'ProfessorAlunos'>;

function telHref(telefone: string) {
  const d = telefone.replace(/\D/g, '');
  return d ? `tel:${d}` : '';
}

export function ProfessorAlunosScreen(_props: Props) {
  const alunos = filtrarAlunosProfessor();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>LISTA DE ALUNOS</Text>
      <Text style={styles.title}>Alunos</Text>
      <Text style={styles.sub}>
        {alunos.length} aluno(s) nas turmas vinculadas: {professorPerfilDemo.turmasVinculadas.join(', ')}.
      </Text>

      <View style={styles.searchHint}>
        <Ionicons name="search-outline" size={20} color={colors.textMuted} />
        <Text style={styles.searchTxt}>
          Em produção: busca por nome ou matrícula. Toque no telefone para ligar.
        </Text>
      </View>

      {alunos.map((a) => (
        <View key={a.id} style={styles.card}>
          <View style={styles.cardHead}>
            <View style={styles.avatar}>
              <Text style={styles.avatarTxt}>{a.nome.charAt(0)}</Text>
            </View>
            <View style={styles.headTxt}>
              <Text style={styles.nome}>{a.nome}</Text>
              <View style={styles.matRow}>
                <Ionicons name="id-card-outline" size={14} color={colors.primary} />
                <Text style={styles.mat}> {a.matricula}</Text>
              </View>
            </View>
          </View>

          <View style={styles.sep} />

          <View style={styles.row}>
            <Ionicons name="layers-outline" size={18} color={colors.textSecondary} />
            <View style={styles.rowCol}>
              <Text style={styles.lbl}>Turma matriculada</Text>
              <Text style={styles.val}>{a.turma}</Text>
            </View>
          </View>

          <View style={styles.row}>
            <Ionicons name="call-outline" size={18} color={colors.textSecondary} />
            <View style={styles.rowCol}>
              <Text style={styles.lbl}>Telefone</Text>
              <Pressable
                onPress={() => {
                  const href = telHref(a.telefone);
                  if (href) void Linking.openURL(href);
                }}
              >
                <Text style={styles.tel}>{a.telefone}</Text>
              </Pressable>
            </View>
          </View>

          <View style={styles.row}>
            <Ionicons name="mail-outline" size={18} color={colors.textSecondary} />
            <View style={styles.rowCol}>
              <Text style={styles.lbl}>E-mail</Text>
              <Text style={styles.valSm}>{a.email}</Text>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110, paddingTop: 8 },
  kicker: { fontSize: 11, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 6 },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  searchHint: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    padding: 14,
    borderRadius: 14,
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  searchTxt: { flex: 1, fontSize: 13, color: colors.textMuted, lineHeight: 18 },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 18,
    marginTop: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHead: { flexDirection: 'row', gap: 14 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: { fontSize: 22, fontWeight: '800', color: colors.primary },
  headTxt: { flex: 1, justifyContent: 'center' },
  nome: { fontSize: 18, fontWeight: '800', color: colors.text },
  matRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  mat: { fontSize: 14, fontWeight: '700', color: colors.text },
  sep: { height: 1, backgroundColor: colors.borderLight, marginVertical: 14 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginTop: 12 },
  rowCol: { flex: 1 },
  lbl: { fontSize: 11, fontWeight: '700', color: colors.textMuted, textTransform: 'uppercase' },
  val: { fontSize: 15, fontWeight: '800', color: colors.primary, marginTop: 4 },
  valSm: { fontSize: 14, color: colors.text, marginTop: 4 },
  tel: { fontSize: 16, fontWeight: '800', color: colors.info, marginTop: 4, textDecorationLine: 'underline' },
});
