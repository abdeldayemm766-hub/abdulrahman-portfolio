// تحديث سنة الحقوق تلقائيًا
document.getElementById('year').textContent = new Date().getFullYear();

// تمييز رابط القسم المعروض حاليًا في القائمة
const links = document.querySelectorAll('nav div a');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    links.forEach((link) => {
      const active = link.getAttribute('href') === '#' + entry.target.id;
      link.style.textDecoration = active ? 'underline' : 'none';
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('main section').forEach((s) => observer.observe(s));
