// Prototype only: actual SHEIN cart parsing and secure admin settings are not connected yet.
const usdInput = document.getElementById('usd');
const iqdOutput = document.getElementById('iqd');
const DEMO_EXCHANGE_RATE = 1450; // Replace with secure admin-managed setting before launch.
usdInput.addEventListener('input', () => {
  const amount = Math.max(0, Number(usdInput.value) || 0);
  iqdOutput.textContent = Math.round(amount * DEMO_EXCHANGE_RATE).toLocaleString('en-US') + ' د.ع';
});
document.getElementById('checkBtn').addEventListener('click', () => {
  const link = document.getElementById('cartLink').value.trim();
  if (!link) { alert('الصقي رابط مشاركة سلة شي إن أولاً.'); return; }
  alert('تم استلام الرابط في النموذج التجريبي. ربط قراءة سلة شي إن يحتاج إعداد الخادم واختبار الرابط قبل تفعيل الطلبات.');
});
