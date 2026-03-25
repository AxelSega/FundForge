import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer'
import { BlueprintData } from '@/lib/types'

const styles = StyleSheet.create({
  page: { backgroundColor: '#F8F9FC', fontFamily: 'Helvetica', padding: 40 },
  coverPage: { backgroundColor: '#0A1628', padding: 60, justifyContent: 'center', alignItems: 'center', minHeight: '100%' },
  logo: { width: 160, height: 48, objectFit: 'contain', marginBottom: 40 },
  coverTitle: { fontSize: 32, fontFamily: 'Helvetica-Bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 8 },
  coverSubtitle: { fontSize: 14, color: '#C9A84C', textAlign: 'center', marginBottom: 32 },
  coverTagline: { fontSize: 11, color: '#94A3B8', textAlign: 'center' },
  coverDate: { fontSize: 11, color: '#64748B', textAlign: 'center', marginTop: 16 },

  sectionTitle: { fontSize: 16, fontFamily: 'Helvetica-Bold', color: '#0A1628', marginBottom: 10, paddingBottom: 6, borderBottomWidth: 2, borderBottomColor: '#C9A84C' },
  body: { fontSize: 11, color: '#1A2236', lineHeight: 1.6 },
  stepRow: { flexDirection: 'row', gap: 10, marginBottom: 6 },
  stepNum: { width: 22, height: 22, backgroundColor: '#C9A84C', borderRadius: 11, fontSize: 10, color: '#FFFFFF', fontFamily: 'Helvetica-Bold', textAlign: 'center', paddingTop: 5 },
  stepText: { fontSize: 11, color: '#1A2236', flex: 1, lineHeight: 1.5 },
  checkRow: { flexDirection: 'row', gap: 8, marginBottom: 5 },
  checkMark: { fontSize: 11, color: '#16A34A', fontFamily: 'Helvetica-Bold' },
  ctaBox: { backgroundColor: '#0A1628', borderRadius: 8, padding: 24, marginTop: 20, alignItems: 'center' },
  ctaTitle: { fontSize: 18, fontFamily: 'Helvetica-Bold', color: '#FFFFFF', textAlign: 'center', marginBottom: 8 },
  ctaBody: { fontSize: 11, color: '#C9A84C', textAlign: 'center' },
  pageTitle: { fontSize: 20, fontFamily: 'Helvetica-Bold', color: '#0A1628', marginBottom: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#E2E8F0' },
})

interface BlueprintPDFProps {
  blueprint: BlueprintData
  name: string
  date: string
}

export default function BlueprintPDF({ blueprint, name, date }: BlueprintPDFProps) {
  return (
    <Document title={`Altarius Fund Blueprint — ${name}`}>
      {/* Cover */}
      <Page size="A4" style={styles.coverPage}>
        <Image src="/logo-padded.png" style={styles.logo} />
        <Text style={styles.coverTitle}>Your Fund Blueprint</Text>
        <Text style={styles.coverSubtitle}>Prepared exclusively for {name}</Text>
        <Text style={styles.coverTagline}>Malta's #1 Fund Solutions Provider — AIFM | CASP MiCA</Text>
        <Text style={styles.coverDate}>{date}</Text>
      </Page>

      {/* Structure + Regulatory */}
      <Page size="A4" style={styles.page}>
        <Text style={styles.pageTitle}>Fund Blueprint — {name}</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🏛️ Recommended Structure</Text>
          <Text style={styles.body}>{blueprint.recommendedStructure}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📋 Regulatory Pathway</Text>
          <Text style={styles.body}>{blueprint.regulatoryPathway}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📅 Launch Timeline</Text>
          <Text style={styles.body}>{blueprint.timeline}</Text>
        </View>
      </Page>

      {/* Steps + Cost */}
      <Page size="A4" style={styles.page}>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🚀 Key Launch Steps</Text>
          {blueprint.keySteps.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <Text style={styles.stepNum}>{i + 1}</Text>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>💶 Cost Estimate</Text>
          <Text style={styles.body}>{typeof blueprint.costEstimate === 'object' ? Object.entries(blueprint.costEstimate as Record<string, string>).map(([k, v]) => `${k}: ${v}`).join('\n') : blueprint.costEstimate}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🇲🇹 Why Malta</Text>
          {blueprint.whyMalta.map((point, i) => (
            <View key={i} style={styles.checkRow}>
              <Text style={styles.checkMark}>✓</Text>
              <Text style={styles.body}>{point}</Text>
            </View>
          ))}
        </View>
      </Page>

      {/* Next Steps */}
      <Page size="A4" style={styles.page}>
        <View style={styles.ctaBox}>
          <Text style={styles.ctaTitle}>Your Blueprint is ready.</Text>
          <Text style={[styles.ctaBody, { marginBottom: 8 }]}>Your fund could be live in as little as {blueprint.timeline}.</Text>
          <Text style={styles.ctaBody}>{blueprint.nextSteps}</Text>
        </View>
        <View style={{ marginTop: 30, alignItems: 'center' }}>
          <Text style={{ fontSize: 11, color: '#64748B', textAlign: 'center' }}>
            Altarius Group · Malta · contact@altarius.group{'\n'}
            AIFM Licensed · CASP MiCA Regulated · MFSA Supervised
          </Text>
        </View>
      </Page>
    </Document>
  )
}
