import EmailConfigForm from '../components/forms/EmailConfigForm';

export default function SettingsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">⚙️ Cấu hình hệ thống</h2>
        <p className="text-gray-500 mt-1">Cấu hình SMTP để gửi email</p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-800">📧 Cấu hình SMTP</h3>
            <p className="text-sm text-gray-500 mt-1">
              Cấu hình máy chủ SMTP để gửi email thông báo
            </p>
          </div>
          <div className="p-6">
            <EmailConfigForm />
          </div>
        </div>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-800 mb-2">💡 Gợi ý cấu hình</h4>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• <strong>Gmail:</strong> smtp.gmail.com, port 587, cần App Password</li>
            <li>• <strong>Outlook:</strong> smtp.office365.com, port 587</li>
            <li>• <strong>Mailtrap:</strong> sandbox.smtp.mailtrap.io, port 2525 (test)</li>
            <li>• <strong>Local:</strong> localhost, port 1025 (MailHog)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
