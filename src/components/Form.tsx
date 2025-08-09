import { useState } from 'react';

type FormProps = {
  onSubmit: (formData: { name: string; email: string; message: string }) => void;
};

export default function Form({ onSubmit }: FormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name.trim() && formData.email.trim() && formData.message.trim()) {
      onSubmit(formData);
      setFormData({ name: '', email: '', message: '' });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 bg-white shadow-md rounded flex flex-col space-y-3 max-w-md w-full"
      style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
    >
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Введіть ім’я"
        className="border p-2 rounded w-full"
      />
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Введіть email"
        className="border p-2 rounded w-full"
        style={{ marginBottom: '1rem' }}
      />
      <textarea
        name="message"
        value={formData.message}
        onChange={handleChange}
        placeholder="Введіть повідомлення"
        className="border p-2 rounded w-full min-h-[80px]"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white py-2 px-4 rounded w-full"
        style={{ marginTop: '1rem', display: 'block' }}>
        Надіслати
      </button>
    </form>
  );
}
