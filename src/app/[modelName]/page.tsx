import ClientViewer from '@/components/ClientViewer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'NEUROMEKA | ROBOT VIEWER',
  icons: {
    icon: 'https://72dot.com/viewer/img/neuromeka_symbol.svg',
  },
};

export default async function Page(props: { params: Promise<{ modelName: string }> | { modelName: string } }) {
  const params = await props.params;

  return (
    <main className="w-full h-[100dvh] overflow-hidden relative">
      {/* Preload Google Material Symbols */}
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,0..200" rel="stylesheet" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;700&display=swap" rel="stylesheet" />
      <ClientViewer modelName={params.modelName} />
    </main>
  );
}
