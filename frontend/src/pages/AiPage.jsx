import { Button, Card, PageTitle, Textarea } from '../components/ui';

export default function AiPage() {
  return (
    <>
      <PageTitle title="AI Task Generator" />
      <Card className="space-y-4">
        <Textarea label="Ceritakan tugasmu" maxLength={1000} placeholder="Besok harus selesaikan laporan praktikum..." />
        <Button disabled>Buat draft (tahap 9)</Button>
      </Card>
    </>
  );
}