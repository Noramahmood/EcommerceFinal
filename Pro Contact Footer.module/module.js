function copyEmailToClipboard() {
  const emailText = document.getElementById('email-text').innerText;
  const tooltip = document.getElementById('copy-tooltip');
  const card = document.querySelector('.email-card-wrapper');

  // أمر النسخ
  navigator.clipboard.writeText(emailText).then(() => {
    
    // تغيير الشكل ليدل على النجاح
    tooltip.innerText = "Copied!";
    card.classList.add('copied');

    // إرجاع الشكل الأصلي بعد ثانية ونص
    setTimeout(() => {
      tooltip.innerText = "Click to Copy";
      card.classList.remove('copied');
    }, 1500);
  });
}