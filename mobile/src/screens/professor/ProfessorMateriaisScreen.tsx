import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  getProfessorTurmasVinculadas,
  professorMateriaisInicial,
  type ProfessorMaterialRow,
} from '../../mocks/professorMock';
import type { ProfessorTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<ProfessorTabParamList, 'ProfessorMateriais'>;

let nextId = 100;

export function ProfessorMateriaisScreen(_props: Props) {
  const turmasOpts = getProfessorTurmasVinculadas();
  const [lista, setLista] = useState<ProfessorMaterialRow[]>(professorMateriaisInicial);
  const [titulo, setTitulo] = useState('');
  const [turmaSel, setTurmaSel] = useState(turmasOpts[0] ?? '');
  const [aberto, setAberto] = useState(false);

  const enviar = useCallback(() => {
    const t = titulo.trim();
    if (!t) {
      Alert.alert('Material', 'Informe um título para o arquivo.');
      return;
    }
    const hoje = new Date();
    const data = `${String(hoje.getDate()).padStart(2, '0')}/${String(hoje.getMonth() + 1).padStart(2, '0')}/${hoje.getFullYear()}`;
    const novo: ProfessorMaterialRow = {
      id: String(nextId++),
      titulo: t,
      turma: turmaSel,
      enviadoEm: data,
      tamanho: 'simulado',
    };
    setLista((prev) => [novo, ...prev]);
    setTitulo('');
    setAberto(false);
    Alert.alert(
      'Envio simulado',
      'Em produção aqui integraria com armazenamento (S3, Drive, etc.). O material foi adicionado à lista local.'
    );
  }, [titulo, turmaSel]);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>BIBLIOTECA DA TURMA</Text>
      <Text style={styles.title}>Materiais</Text>
      <Text style={styles.sub}>
        Envie PDFs, listas ou links para as turmas vinculadas. Apenas: {turmasOpts.join(', ')}.
      </Text>

      <Pressable style={styles.uploadCard} onPress={() => setAberto((v) => !v)}>
        <View style={styles.uploadIco}>
          <Ionicons name="cloud-upload-outline" size={28} color={colors.primary} />
        </View>
        <View style={styles.uploadTxt}>
          <Text style={styles.uploadTit}>Enviar novo material</Text>
          <Text style={styles.uploadSub}>
            Toque para {aberto ? 'ocultar' : 'abrir'} o formulário (simulação sem ficheiro real).
          </Text>
        </View>
        <Ionicons name={aberto ? 'chevron-up' : 'chevron-down'} size={22} color={colors.textMuted} />
      </Pressable>

      {aberto ? (
        <View style={styles.form}>
          <Text style={styles.label}>Título do material</Text>
          <TextInput
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
            placeholder="Ex.: Lista de conectivos — aula 12"
            placeholderTextColor={colors.textMuted}
          />
          <Text style={styles.label}>Turma de destino</Text>
          <View style={styles.chips}>
            {turmasOpts.map((c) => (
              <Pressable
                key={c}
                style={[styles.chip, turmaSel === c && styles.chipOn]}
                onPress={() => setTurmaSel(c)}
              >
                <Text style={[styles.chipTxt, turmaSel === c && styles.chipTxtOn]}>{c}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={styles.btnSimula} onPress={() => Alert.alert('Arquivo', 'Em produção: escolher ficheiro do telemóvel.')}>
            <Ionicons name="attach-outline" size={20} color={colors.textSecondary} />
            <Text style={styles.btnSimulaTxt}>Anexar ficheiro (demo)</Text>
          </Pressable>
          <Pressable style={styles.btnEnviar} onPress={enviar}>
            <Ionicons name="send" size={18} color={colors.white} />
            <Text style={styles.btnEnviarTxt}> Publicar material</Text>
          </Pressable>
        </View>
      ) : null}

      <Text style={styles.listTit}>Publicados ({lista.length})</Text>
      {lista.map((m) => (
        <View key={m.id} style={styles.card}>
          <View style={styles.cardIcon}>
            <Ionicons name="document-text-outline" size={24} color={colors.primary} />
          </View>
          <View style={styles.cardBody}>
            <Text style={styles.cardTit}>{m.titulo}</Text>
            <Text style={styles.cardMeta}>
              {m.turma} · {m.enviadoEm}
            </Text>
            <Text style={styles.cardTam}>{m.tamanho}</Text>
          </View>
          <Pressable
            hitSlop={8}
            onPress={() => Alert.alert('Material', `Partilhar ou remover "${m.titulo}" (demo).`)}
          >
            <Ionicons name="ellipsis-vertical" size={20} color={colors.textMuted} />
          </Pressable>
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
  uploadCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 18,
    marginTop: 18,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.primarySoft2,
  },
  uploadIco: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadTxt: { flex: 1 },
  uploadTit: { fontSize: 17, fontWeight: '800', color: colors.text },
  uploadSub: { fontSize: 13, color: colors.textSecondary, marginTop: 4, lineHeight: 18 },
  form: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 18,
    marginTop: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  label: { fontSize: 12, fontWeight: '800', color: colors.textMuted, marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    color: colors.text,
    marginBottom: 16,
  },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.bgGrayCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipTxt: { fontSize: 12, fontWeight: '700', color: colors.text },
  chipTxtOn: { color: colors.white },
  btnSimula: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.bgGrayCard,
    marginBottom: 12,
  },
  btnSimulaTxt: { fontSize: 14, fontWeight: '600', color: colors.textSecondary },
  btnEnviar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  btnEnviarTxt: { fontSize: 15, fontWeight: '800', color: colors.white },
  listTit: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: 24, marginBottom: 12 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: { flex: 1 },
  cardTit: { fontSize: 16, fontWeight: '800', color: colors.text },
  cardMeta: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  cardTam: { fontSize: 11, fontWeight: '700', color: colors.textMuted, marginTop: 4 },
});
