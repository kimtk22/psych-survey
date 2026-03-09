/**
 * 검사 결과 PDF 문서 (@react-pdf/renderer)
 * API 라우트에서 서버 측 renderToBuffer로 사용
 */

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import { existsSync } from "fs";
import { join } from "path";
import type { ResultReport } from "@/types/survey";

// 한글 폰트: public/fonts/NotoSansKR-Regular.ttf 있으면 등록
const fontPath = join(process.cwd(), "public", "fonts", "NotoSansKR-Regular.ttf");
const useKoreanFont = existsSync(fontPath);
if (useKoreanFont) {
  Font.register({ family: "NotoSansKR", src: fontPath });
}

const fontFamily = useKoreanFont ? "NotoSansKR" : "Helvetica";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily,
  },
  title: {
    fontSize: 18,
    marginBottom: 20,
    fontWeight: "bold",
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "bold",
  },
  body: {
    fontSize: 10,
    lineHeight: 1.5,
    marginBottom: 6,
  },
  score: {
    fontSize: 12,
    marginBottom: 4,
  },
});

interface PsychReportPdfProps {
  report: ResultReport;
}

/** React PDF Text는 문자열/숫자만 허용. 객체가 들어가면 에러 #31 발생하므로 안전하게 문자열로 변환 */
function safeText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  return String(value);
}

export function PsychReportPdf({ report }: PsychReportPdfProps) {
  const dimensions = Array.isArray(report.dimensions) ? report.dimensions : [];
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>심리검사 결과 리포트</Text>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>종합 해석</Text>
          <Text style={styles.score}>총점: {safeText(report.totalScore)}</Text>
          <Text style={styles.body}>{safeText(report.summaryInterpretation)}</Text>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>차원별 결과</Text>
          {dimensions.map((dim, idx) => (
            <View key={dim && typeof dim === "object" && "name" in dim ? String(dim.name) : idx}>
              <Text style={styles.score}>
                {safeText(dim?.name)}: {safeText(dim?.score)}
              </Text>
              <Text style={styles.body}>{safeText(dim?.interpretation)}</Text>
            </View>
          ))}
        </View>
      </Page>
    </Document>
  );
}
