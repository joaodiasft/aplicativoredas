import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StudentTopBar } from '../../components/student/StudentTopBar';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import { logoutToLogin } from '../../navigation/logoutToWelcome';
import type { AlunoRootStackParamList } from '../../navigation/roleNavTypes';
import type { AlunoTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<AlunoTabParamList, 'AlunoTabPerfil'>;

const WA_SUPORTE =
  'https://wa.me/5511999999999?text=Ol%C3%A1%2C%20sou%20aluno%28a%29%20e%20preciso%20de%20ajuda.';

export function AlunoPerfilScreen(_props: Props) {
  const { user, signOut, updateNome } = useAuth();
  const rootNav = useNavigation();
  const ctx = getAlunoStudentContext(user?.email);
  const [modalDados, setModalDados] = useState(false);
  const [modalAssin, setModalAssin] = useState(false);
  const [nomeEdit, setNomeEdit] = useState(user?.nome ?? '');
  const [senhaVisivel, setSenhaVisivel] = useState<Record<string, boolean>>({});

  function openStack(name: keyof AlunoRootStackParamList) {
    const parent = rootNav.getParent();
    if (parent && 'navigate' in parent) {
      (parent as { navigate: (n: keyof AlunoRootStackParamList) => void }).navigate(name);
    }
  }

  function toggleSenha(id: string) {
    setSenhaVisivel((p) => ({ ...p, [id]: !p[id] }));
  }

  function salvarNome() {
    updateNome(nomeEdit);
    setModalDados(false);
    Alert.alert('Perfil', 'Nome atualizado (nesta sessão).');
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StudentTopBar />

        <View style={styles.avatarWrap}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={colors.primarySoft2} />
          </View>
          <Pressable style={styles.editFab}>
            <Ionicons name="pencil" size={14} color={colors.white} />
          </Pressable>
        </View>
        <Text style={styles.kicker}>ÁREA DO ESTUDANTE</Text>
        <Text style={styles.nome}>{user?.nome}</Text>
        <Text style={styles.email}>{user?.email}</Text>

        <Text style={styles.secTit}>Informações acadêmicas</Text>
        <View style={styles.acadBox}>
          <View style={styles.matRow}>
            <Text style={styles.matLab}>Matrícula</Text>
            <Text style={styles.matVal}>{user?.matricula ?? ctx.matricula}</Text>
          </View>
          <Text style={styles.cursosTit}>Cursos matriculados</Text>
          {ctx.cursos.map((c) => (
            <View key={c.id} style={styles.cursoChipRow}>
              <Ionicons name={c.icon} size={18} color={colors.burgundyLogo} />
              <Text style={styles.cursoChipTxt}>{c.titulo}</Text>
            </View>
          ))}
          <View style={[styles.acadCard, styles.mediaCard]}>
            <View style={styles.mediaIco}>
              <Ionicons name="trending-up" size={20} color={colors.burgundyLogo} />
            </View>
            <Text style={styles.mediaLab}>MÉDIA ATUAL (redação)</Text>
            <Text style={styles.mediaNum}>
              {ctx.matriculadoRedacao ? String(ctx.turma.mediaAtual) : '—'}
            </Text>
          </View>
        </View>

        <Text style={styles.secTit}>Meus cursos</Text>
        {ctx.cursos.map((c) => (
          <View key={c.id} style={styles.cursoCard}>
            <View style={styles.cursoRow}>
              <View style={styles.cursoIcon}>
                <Ionicons name={c.icon} size={22} color={colors.burgundyLogo} />
              </View>
              <View style={styles.cursoMid}>
                <View style={styles.cursoTop}>
                  <Text style={styles.cursoTit}>{c.titulo}</Text>
                  <View style={styles.ativoBadge}>
                    <Text style={styles.ativoTxt}>ATIVO</Text>
                  </View>
                </View>
                <Text style={styles.cursoDesc}>{c.desc}</Text>
                <Text style={styles.cursoMat}>
                  <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} />{' '}
                  Matrícula: <Text style={styles.cursoMatBold}>{c.matriculaData}</Text>
                </Text>
                <View style={styles.senhaRow}>
                  <Text style={styles.senhaLab}>Senha de acesso</Text>
                  <Text style={styles.senhaVal}>
                    {senhaVisivel[c.id] ? c.senhaPlataforma : '••••••••'}
                  </Text>
                  <Pressable onPress={() => toggleSenha(c.id)} hitSlop={8}>
                    <Ionicons
                      name={senhaVisivel[c.id] ? 'eye-off-outline' : 'eye-outline'}
                      size={22}
                      color={colors.primary}
                    />
                  </Pressable>
                </View>
              </View>
            </View>
            <Pressable style={styles.btnCurso} onPress={() => openStack('AlunoPlataformas')}>
              <Text style={styles.btnCursoTxt}>ACESSAR CURSO</Text>
              <Ionicons name="arrow-forward" size={18} color={colors.white} />
            </Pressable>
          </View>
        ))}

        <View style={styles.statsBox}>
          <Ionicons name="document-text-outline" size={28} color={colors.primary} />
          <View style={styles.statsMid}>
            <Text style={styles.statsTit}>Redações entregues</Text>
            <Text style={styles.statsSub}>Total de envios corrigidos no curso de redação</Text>
          </View>
          <Text style={styles.statsNum}>{ctx.redacoesEntregues}</Text>
        </View>

        <Text style={styles.secTit}>Preferências</Text>
        <View style={styles.prefBox}>
          <Pressable
            style={styles.prefRow}
            onPress={() => {
              setNomeEdit(user?.nome ?? '');
              setModalDados(true);
            }}
          >
            <Ionicons name="person-outline" size={22} color={colors.burgundyLogo} />
            <Text style={styles.prefTxt}>Dados pessoais</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
          <Pressable
            style={styles.prefRow}
            onPress={() =>
              Alert.alert(
                'Segurança',
                'Para redefinir a senha, confirme com a secretaria ou use o e-mail de recuperação enviado no cadastro (demo).'
              )
            }
          >
            <Ionicons name="lock-closed-outline" size={22} color={colors.burgundyLogo} />
            <Text style={styles.prefTxt}>Segurança · solicitar nova senha</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
          <Pressable style={styles.prefRow} onPress={() => setModalAssin(true)}>
            <Ionicons name="card-outline" size={22} color={colors.burgundyLogo} />
            <Text style={styles.prefTxt}>Assinatura</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
          <Pressable
            style={styles.prefRow}
            onPress={() => void Linking.openURL(WA_SUPORTE)}
          >
            <Ionicons name="logo-whatsapp" size={22} color={colors.success} />
            <Text style={styles.prefTxt}>Suporte · WhatsApp</Text>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        </View>

        {ctx.matriculadoRedacao && ctx.evolucaoSemanas.length > 0 ? (
          <>
            <Text style={styles.secTit}>Evolução de redações</Text>
            <View style={styles.evoBox}>
              <View style={styles.evoRow}>
                {ctx.evolucaoSemanas.map((e) => {
                  const maxBar = 1000;
                  const h = 32 + Math.round((e.val / maxBar) * 88);
                  return (
                    <View key={e.sem} style={styles.evoCol}>
                      <View style={styles.evoBarTrack}>
                        <View
                          style={[
                            styles.evoBarFill,
                            e.dest ? styles.evoBarOn : styles.evoBarOff,
                            { height: h },
                          ]}
                        >
                          <Text style={[styles.evoVal, e.dest && styles.evoValOn]}>{e.val}</Text>
                        </View>
                      </View>
                      <Text style={styles.evoSem}>{e.sem}</Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </>
        ) : null}

        <Pressable
          style={({ pressed }) => [styles.sair, pressed && { opacity: 0.9 }]}
          onPress={() => logoutToLogin(signOut)}
        >
          <Ionicons name="log-out-outline" size={22} color={colors.primary} />
          <Text style={styles.sairTxt}>Sair da Conta</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={modalDados} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setModalDados(false)}>
          <Pressable style={styles.modalBox} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTit}>Editar nome</Text>
            <TextInput
              style={styles.input}
              value={nomeEdit}
              onChangeText={setNomeEdit}
              placeholder="Seu nome"
              placeholderTextColor={colors.textMuted}
            />
            <View style={styles.modalBtns}>
              <Pressable style={styles.modalBtnGhost} onPress={() => setModalDados(false)}>
                <Text style={styles.modalBtnGhostTxt}>Cancelar</Text>
              </Pressable>
              <Pressable style={styles.modalBtnOk} onPress={salvarNome}>
                <Text style={styles.modalBtnOkTxt}>Guardar</Text>
              </Pressable>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      <Modal visible={modalAssin} transparent animationType="fade">
        <Pressable style={styles.modalOverlay} onPress={() => setModalAssin(false)}>
          <Pressable style={styles.modalBox} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.modalTit}>Planos por curso</Text>
            {ctx.cursos.map((c) => (
              <View key={c.id} style={styles.planRow}>
                <Text style={styles.planCurso}>{c.titulo}</Text>
                <Text style={styles.planDet}>
                  {c.planoLabel} · {c.planoTipo}
                </Text>
              </View>
            ))}
            <Pressable style={styles.modalBtnFull} onPress={() => setModalAssin(false)}>
              <Text style={styles.modalBtnOkTxt}>Fechar</Text>
            </Pressable>
          </Pressable>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110 },
  avatarWrap: { alignSelf: 'center', marginTop: 8, position: 'relative' },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
  },
  editFab: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.white,
  },
  kicker: {
    textAlign: 'center',
    fontSize: 11,
    fontWeight: '800',
    color: colors.burgundyLogo,
    marginTop: 14,
    letterSpacing: 0.5,
  },
  nome: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginTop: 4,
  },
  email: { textAlign: 'center', fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  secTit: {
    fontSize: 15,
    fontWeight: '800',
    color: colors.text,
    marginTop: 24,
    marginBottom: 12,
  },
  acadBox: {
    backgroundColor: colors.bgGrayCard,
    borderRadius: 20,
    padding: 14,
    gap: 10,
  },
  matRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    padding: 14,
  },
  matLab: { fontSize: 12, fontWeight: '700', color: colors.textMuted },
  matVal: { fontSize: 16, fontWeight: '800', color: colors.text },
  cursosTit: { fontSize: 11, fontWeight: '800', color: colors.textMuted, marginTop: 4 },
  cursoChipRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: 12,
  },
  cursoChipTxt: { fontSize: 14, fontWeight: '700', color: colors.text },
  acadCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  mediaCard: { backgroundColor: colors.primarySoft, flexDirection: 'column', alignItems: 'flex-start' },
  mediaIco: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mediaLab: { fontSize: 10, fontWeight: '800', color: colors.burgundyLogo, marginTop: 8 },
  mediaNum: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 4 },
  cursoCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cursoRow: { flexDirection: 'row', gap: 14 },
  cursoIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cursoMid: { flex: 1 },
  cursoTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cursoTit: { flex: 1, fontSize: 17, fontWeight: '800', color: colors.text },
  ativoBadge: {
    backgroundColor: colors.successSoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ativoTxt: { fontSize: 9, fontWeight: '800', color: colors.success },
  cursoDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
  cursoMat: { fontSize: 12, color: colors.textSecondary, marginTop: 10 },
  cursoMatBold: { fontWeight: '800', color: colors.text },
  senhaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    gap: 8,
    backgroundColor: colors.bgGrayCard,
    borderRadius: 12,
    padding: 10,
  },
  senhaLab: { fontSize: 11, fontWeight: '700', color: colors.textMuted, width: 110 },
  senhaVal: { flex: 1, fontSize: 14, fontWeight: '700', color: colors.text },
  btnCurso: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 999,
    marginTop: 16,
  },
  btnCursoTxt: { fontSize: 14, fontWeight: '800', color: colors.white, letterSpacing: 0.5 },
  statsBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primarySoft,
    borderRadius: 20,
    padding: 18,
    gap: 14,
    marginTop: 8,
  },
  statsMid: { flex: 1 },
  statsTit: { fontSize: 16, fontWeight: '800', color: colors.burgundyLogo },
  statsSub: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  statsNum: { fontSize: 32, fontWeight: '800', color: colors.primary },
  prefBox: {
    backgroundColor: colors.bgGrayCard,
    borderRadius: 20,
    padding: 8,
  },
  prefRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 14,
    padding: 14,
    marginBottom: 8,
    gap: 12,
  },
  prefTxt: { flex: 1, fontSize: 15, fontWeight: '600', color: colors.text },
  evoBox: {
    backgroundColor: colors.primarySoft,
    borderRadius: 20,
    padding: 18,
  },
  evoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    minHeight: 128,
    paddingHorizontal: 4,
  },
  evoCol: { flex: 1, alignItems: 'center', maxWidth: '20%' },
  evoBarTrack: {
    width: '78%',
    maxWidth: 40,
    height: 120,
    justifyContent: 'flex-end',
    alignItems: 'stretch',
  },
  evoBarFill: {
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
    paddingVertical: 6,
  },
  evoBarOff: { backgroundColor: colors.primarySoft2 },
  evoBarOn: { backgroundColor: colors.burgundyLogo },
  evoVal: { fontSize: 9, fontWeight: '800', color: colors.burgundyLogo, textAlign: 'center' },
  evoValOn: { color: colors.white },
  evoSem: { fontSize: 9, fontWeight: '700', color: colors.textMuted, marginTop: 8 },
  sair: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    marginTop: 28,
    paddingVertical: 16,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
  },
  sairTxt: { fontSize: 16, fontWeight: '800', color: colors.primary },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalBox: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 20,
  },
  modalTit: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 14 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: colors.text,
  },
  modalBtns: { flexDirection: 'row', gap: 10, marginTop: 18 },
  modalBtnGhost: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.bgGrayCard,
  },
  modalBtnGhostTxt: { fontWeight: '700', color: colors.textSecondary },
  modalBtnOk: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  modalBtnOkTxt: { fontWeight: '800', color: colors.white },
  planRow: {
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  planCurso: { fontSize: 15, fontWeight: '800', color: colors.text },
  planDet: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  modalBtnFull: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
});
