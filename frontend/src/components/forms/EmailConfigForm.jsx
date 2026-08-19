import { useState, useEffect } from 'react';
import { getSmtpConfig, saveSmtpConfig, testSmtpConfig } from '../../services/api';

export default function EmailConfigForm() {
  const [form, setForm] = useState({
    host: '',
    port: 587,
    secure: false,
    user: '',
    pass: '',
    from: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const response = await getSmtpConfig();
      const config = response.data.data;
      setForm({
        host: config.host || '',
        port: config.port || 587,
        secure: config.secure || false,
        user: config.user || '',
        pass: config.pass === '********' ? '' : config.pass || '',
        from: config.from || '',
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể tải cấu hình SMTP');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    setError(null);

    try {
      await saveSmtpConfig(form);
      setMessage('✅ Cấu hình SMTP đã được lưu thành công!');
    } catch (err) {
      setError(err.response?.data?.error || 'Không thể lưu cấu hình SMTP');
    } finally {
      setSaving(false);
    }
  };

  const handleTest = async () => {
    setTesting(true);
    setMessage(null);
    setError(null);

    try {
      await testSmtpConfig(form);
      setMessage('✅ Kết nối SMTP thành công!');
    } catch (err) {
      setError(err.response?.data?.error || 'Kết nối SMTP thất bại');
    } finally {
      setTesting(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8 text-gray-500">Đang tải...</div>;
  }

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            SMTP Host <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.host}
            onChange={(e) => setForm({ ...form, host: e.target.value })}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="smtp.gmail.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Port <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            required
            value={form.port}
            onChange={(e) => setForm({ ...form, port: parseInt(e.target.value) })}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="587"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={form.secure}
            onChange={(e) => setForm({ ...form, secure: e.target.checked })}
            className="text-blue-600"
          />
          <span className="text-sm text-gray-700">Sử dụng SSL/TLS (true cho port 465)</span>
        </label>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Username <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={form.user}
            onChange={(e) => setForm({ ...form, user: e.target.value })}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="your-email@gmail.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            value={form.pass}
            onChange={(e) => setForm({ ...form, pass: e.target.value })}
            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="App password"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email gửi (From)
        </label>
        <input
          type="email"
          value={form.from}
          onChange={(e) => setForm({ ...form, from: e.target.value })}
          className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="no-reply@example.com"
        />
      </div>

      {message && (
        <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-md text-sm">
          {message}
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
        >
          {saving ? 'Đang lưu...' : '💾 Lưu cấu hình'}
        </button>
        <button
          type="button"
          onClick={handleTest}
          disabled={testing}
          className="px-4 py-2 border border-blue-300 text-blue-600 rounded-md hover:bg-blue-50 disabled:opacity-50 transition-colors"
        >
          {testing ? 'Đang kiểm tra...' : '🔌 Kiểm tra kết nối'}
        </button>
      </div>
    </form>
  );
}
