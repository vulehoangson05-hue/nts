const nodemailer = require('nodemailer');
const SettingsModel = require('../models/settings.model');
const config = require('../config');

let transporter = null;

async function getTransporter() {
  if (transporter) return transporter;
  
  const smtpConfig = await SettingsModel.getSmtpConfig();
  const mergedConfig = {
    host: smtpConfig.host || config.smtp.host,
    port: smtpConfig.port || config.smtp.port,
    secure: smtpConfig.secure !== undefined ? smtpConfig.secure : config.smtp.secure,
    auth: {
      user: smtpConfig.user || config.smtp.user,
      pass: smtpConfig.pass || config.smtp.pass,
    },
  };
  
  transporter = nodemailer.createTransport(mergedConfig);
  return transporter;
}

async function sendEmail({ to, subject, html }) {
  const transporter = await getTransporter();
  const smtpConfig = await SettingsModel.getSmtpConfig();
  const from = smtpConfig.from || config.smtp.from;
  
  const info = await transporter.sendMail({
    from: `"Notification System" <${from}>`,
    to,
    subject,
    html,
  });
  
  return {
    messageId: info.messageId,
    accepted: info.accepted,
    rejected: info.rejected,
    response: info.response,
  };
}

async function testConnection(smtpConfig) {
  const testTransporter = nodemailer.createTransport({
    host: smtpConfig.host,
    port: smtpConfig.port,
    secure: smtpConfig.secure,
    auth: {
      user: smtpConfig.user,
      pass: smtpConfig.pass,
    },
  });
  
  return testTransporter.verify();
}

module.exports = { sendEmail, testConnection };
