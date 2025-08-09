import { Card as AntCard } from 'antd';

type CardProps = {
  data: {
    name: string;
    email: string;
    message: string;
  } | null;
};

export default function Card({ data }: CardProps) {
  return (
    <AntCard
      title="Інформація з форми"
      bordered={false}
      style={{ width: 350, marginTop: '1rem' }}
    >
      {data ? (
        <>
          <p><strong>Ім’я:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
          <p><strong>Повідомлення:</strong> {data.message}</p>
        </>
      ) : (
        <p>Заповніть форму, щоб побачити результат</p>
      )}
    </AntCard>
  );
}
