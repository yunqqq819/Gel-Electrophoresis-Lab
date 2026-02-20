document.getElementById('runBtn').addEventListener('click', function() {
  const codeInput = document.getElementById('codeInput').value;
  const message = document.getElementById('message');

  if (codeInput === '1073741824') {
    message.innerText = 'Analysis Authorized. Processing Samples...';
    message.style.color = '#2980b9';

    const bands = document.querySelectorAll('.band');
    bands.forEach((band) => {
      // Reset just in case
      band.style.opacity = '0';
      band.style.transform = 'translateY(-30px)'; // small drop effect

      setTimeout(() => {
        band.style.transition = 'transform 2s ease-out, opacity 1.5s ease-out';
        band.style.transform = 'translateY(0)';
        band.style.opacity = '1';
      }, 50);
    });

  } else {
    message.innerText = 'Invalid Lab Code. Access Denied.';
    message.style.color = '#ff4444';

    // Hide bands if wrong code
    const bands = document.querySelectorAll('.band');
    bands.forEach((band) => {
      band.style.opacity = '0';
    });
  }
});