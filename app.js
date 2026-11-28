Array.from(document.getElementsByTagName('input')).forEach((e, i) => {
  e.addEventListener('keyup', (el) => {
    if (e.value.length > 0) {
      document.getElementsByClassName('Hello')[i].style.color = 'red';
    } else {
      document.getElementsByClassName('Hello')[i].style.transform = 'rotate(0 deg)';
    }
  });
});