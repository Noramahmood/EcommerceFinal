document.addEventListener('DOMContentLoaded', function() {
  const textElement = document.querySelector('.typing-text');
  
  if (textElement && textElement.innerText.length > 0) {
    const originalText = textElement.innerText;
    textElement.innerText = ''; // مسح النص للبدء من جديد
    
    let i = 0;
    function typeWriter() {
      if (i < originalText.length) {
        textElement.innerHTML += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100); // سرعة الكتابة (100 مللي ثانية)
      }
    }
    
    // تأخير بسيط قبل البدء
    setTimeout(typeWriter, 500);
  }
});