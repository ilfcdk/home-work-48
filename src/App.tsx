import { useState } from 'react';
import { Layout } from 'antd';
import Header from './components/Header';
import Form from './components/Form';
import Card from './components/Card';
import './index.css';

export default function App() {
  const [formResult, setFormResult] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  return (
    <Layout className="min-h-screen flex flex-col">
      <Header />
      <Layout.Content className="flex flex-row items-center justify-center flex-1 gap-8 p-8">
        <div style={{ flex: 1, maxWidth: 400 }}>
          <Form onSubmit={setFormResult} />
        </div>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-center' }}>
          <Card data={formResult} />
        </div>
      </Layout.Content>
    </Layout>
  );
}
