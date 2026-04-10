import { useState } from 'react';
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
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ALUNO_ACCOUNTS, TEST_USERS } from '../constants/testUsers';
import { useAuth } from '../context/AuthContext';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';
import type { UserRole } from '../types/auth';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export function LoginScreen({ navigation }: Props) {
  const { signIn } = useAuth();
  const [role, setRole] = useState<UserRole>('aluno');
  const equipeRoles: UserRole[] = ['professor', 'admin'];
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [lembrar, setLembrar] = useState(false);

  const creds = TEST_USERS[role];

  function handleEntrar() {
    if (signIn(role, email, password)) {
      const destino =
        role === 'aluno'
          ? 'AlunoDashboard'
          : role === 'admin'
            ? 'AdminDashboard'
            : 'ProfessorDashboard';
      navigation.reset({
        index: 0,
        routes: [{ name: destino }],
      });
    } else {
      Alert.alert(
        'Não foi possível entrar',
        'E-mail ou senha incorretos para o perfil selecionado.'
      );
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.logo}>Redação Nota Mil</Text>

        <View style={styles.card}>
          <Text style={styles.bemVindo}>Bem-vindo</Text>
          <Text style={styles.subCard}>
            Acesse sua conta para continuar sua jornada.
          </Text>

          <Text style={styles.labelRole}>Perfil</Text>
          <Pressable
            style={({ pressed }) => [
              styles.roleChipAluno,
              role === 'aluno' && styles.roleChipAtivo,
              pressed && styles.pressed,
            ]}
            onPress={() => setRole('aluno')}
          >
            <Text
              style={[
                styles.roleChipTexto,
                role === 'aluno' && styles.roleChipTextoAtivo,
              ]}
            >
              Aluno
            </Text>
          </Pressable>
          <Text style={styles.labelRoleEquipe}>Professor e equipe</Text>
          <View style={styles.roleRow}>
            {equipeRoles.map((r) => (
              <Pressable
                key={r}
                style={({ pressed }) => [
                  styles.roleChip,
                  role === r && styles.roleChipAtivo,
                  pressed && styles.pressed,
                ]}
                onPress={() => setRole(r)}
              >
                <Text
                  style={[
                    styles.roleChipTexto,
                    role === r && styles.roleChipTextoAtivo,
                  ]}
                >
                  {r === 'professor' ? 'Professor' : 'Administrador'}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.dicaTeste}>
            {role === 'aluno'
              ? `Aluno: ${ALUNO_ACCOUNTS.map((a) => a.email).join(' ou ')} · ${ALUNO_ACCOUNTS[0].password}`
              : `Teste: ${creds.email} · ${creds.password}`}
          </Text>

          <Text style={styles.labelInput}>E-MAIL</Text>
          <View style={styles.inputWrap}>
            <Ionicons
              name="mail-outline"
              size={20}
              color={colors.textMuted}
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              value={email}
              onChangeText={setEmail}
              placeholder="seu@email.com"
              placeholderTextColor={colors.textMuted}
            />
          </View>

          <View style={styles.senhaRow}>
            <Text style={styles.labelInput}>SENHA</Text>
            <Pressable hitSlop={8}>
              <Text style={styles.link}>Esqueci minha senha</Text>
            </Pressable>
          </View>
          <View style={styles.inputWrap}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color={colors.textMuted}
              style={styles.inputIcon}
            />
            <TextInput
              style={[styles.input, styles.inputSenha]}
              secureTextEntry={!mostrarSenha}
              value={password}
              onChangeText={setPassword}
              placeholder="••••••••"
              placeholderTextColor={colors.textMuted}
            />
            <Pressable
              onPress={() => setMostrarSenha((v) => !v)}
              style={styles.eyeBtn}
              hitSlop={12}
            >
              <Ionicons
                name={mostrarSenha ? 'eye-off-outline' : 'eye-outline'}
                size={22}
                color={colors.textMuted}
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.lembrarRow}
            onPress={() => setLembrar((v) => !v)}
          >
            <View style={[styles.checkbox, lembrar && styles.checkboxMarcado]}>
              {lembrar ? (
                <Ionicons name="checkmark" size={14} color={colors.white} />
              ) : null}
            </View>
            <Text style={styles.lembrarTexto}>Lembrar de mim</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [styles.botaoEntrar, pressed && { opacity: 0.92 }]}
            onPress={handleEntrar}
          >
            <Text style={styles.botaoEntrarTexto}>Entrar</Text>
          </Pressable>

          <View style={styles.dividerRow}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerTexto}>OU ACESSE COM</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.socialRow}>
            <Pressable
              style={({ pressed }) => [styles.socialBtn, pressed && styles.pressed]}
              onPress={() =>
                Alert.alert('Em breve', 'Login social será integrado em breve.')
              }
            >
              <Text style={styles.socialG}>G</Text>
              <Text style={styles.socialLabel}>Google</Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [styles.socialBtn, pressed && styles.pressed]}
              onPress={() =>
                Alert.alert('Em breve', 'Login com Apple em breve.')
              }
            >
              <Ionicons name="logo-apple" size={22} color={colors.text} />
              <Text style={styles.socialLabel}>Apple</Text>
            </Pressable>
          </View>

          <Text style={styles.cadastro}>
            Não tem uma conta?{' '}
            <Text style={styles.cadastroDestaque}>Crie agora</Text>
          </Text>
        </View>

        <View style={styles.footer}>
          <Pressable hitSlop={8}>
            <Text style={styles.footerLink}>TERMOS</Text>
          </Pressable>
          <Text style={styles.footerDot}>·</Text>
          <Pressable hitSlop={8}>
            <Text style={styles.footerLink}>PRIVACIDADE</Text>
          </Pressable>
          <Text style={styles.footerDot}>·</Text>
          <Pressable hitSlop={8}>
            <Text style={styles.footerLink}>SUPORTE</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  scrollContent: {
    paddingTop: 48,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  logo: {
    textAlign: 'center',
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 28,
    letterSpacing: -0.3,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 28,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 24,
    elevation: 4,
  },
  bemVindo: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
  },
  subCard: {
    marginTop: 8,
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 20,
  },
  labelRole: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  roleRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  roleChipAluno: {
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.bg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 6,
  },
  labelRoleEquipe: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 4,
  },
  roleChip: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.bg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  roleChipAtivo: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.primary,
  },
  roleChipTexto: { fontSize: 15, fontWeight: '600', color: colors.textSecondary },
  roleChipTextoAtivo: { color: colors.primary },
  dicaTeste: {
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: 18,
    lineHeight: 17,
  },
  labelInput: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    marginBottom: 8,
  },
  senhaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
    marginBottom: 8,
  },
  link: { fontSize: 12, fontWeight: '600', color: colors.primary },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    backgroundColor: colors.bg,
    marginBottom: 16,
  },
  inputIcon: { marginLeft: 14 },
  input: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 12,
    fontSize: 16,
    color: colors.text,
  },
  inputSenha: { paddingRight: 8 },
  eyeBtn: { padding: 12 },
  lembrarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 22,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxMarcado: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  lembrarTexto: { fontSize: 14, color: colors.textSecondary },
  botaoEntrar: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 999,
    alignItems: 'center',
  },
  botaoEntrarTexto: { color: colors.white, fontSize: 17, fontWeight: '700' },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
    gap: 12,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerTexto: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.5,
  },
  socialRow: { flexDirection: 'row', gap: 12 },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 16,
    backgroundColor: colors.bg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  socialG: {
    fontSize: 18,
    fontWeight: '800',
    color: '#4285F4',
  },
  socialLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
  cadastro: {
    textAlign: 'center',
    marginTop: 24,
    fontSize: 14,
    color: colors.textSecondary,
  },
  cadastroDestaque: {
    fontWeight: '800',
    color: colors.primary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
    gap: 10,
  },
  footerLink: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 0.8,
  },
  footerDot: { color: colors.textMuted, fontSize: 11 },
  pressed: { opacity: 0.88 },
});
