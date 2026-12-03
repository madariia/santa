// ===== 1. Функция для показа/скрытия поля аллергий =====
function toggleInput(id, show) {
  const el = document.getElementById(id);
  if (el) el.style.display = show ? 'block' : 'none';
}

// ===== 2. Появление текста при прокрутке =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); 
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.feed-item').forEach(el => observer.observe(el));

// ===== 3. Отправка формы в Telegram =====
const TELEGRAM_TOKEN = '9058966100:AAHp8W6lhe_O4x8o8HUZVwozuFT5AUVc9Mk'; 
const TELEGRAM_CHAT_ID = '899480972';

const form = document.getElementById('santaForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = new FormData(form);
  const values = Object.fromEntries(data.entries());

  let allergiesText = values.allergies || '—';
  if (values.allergies === 'Да' && values.allergy_details) {
    allergiesText += ` (${values.allergy_details})`;
  }

  const text = `
🎅 Новая анкета Тайного Санты!

👤 Имя: ${values.name || '—'}
📱 Контакт: ${values.contact || '—'}
✅ Участие: ${values.participate || '—'}
🎭 Вайб: ${values.vibe || '—'}
🎨 Любимый цвет: ${values.color || '—'}
🎁 Радость: ${values.joy || '—'}
🚫 Не хочет: ${values.avoid || '—'}
🍭 Вкус: ${values.taste || '—'}
🧚‍♀️ Винкс: ${values.winks || '—'}
🍹 Коктейль: ${values.cocktail || '—'}
🎵 Трек: ${values.track || '—'}
⚠️ Аллергии: ${allergiesText}
💖 Приятнее: ${values.preference || '—'}
🎁 Подари: ${values.default_gift || '—'}
  `.trim();

  const btn = form.querySelector('button');
  btn.disabled = true;
  status.textContent = 'Отправляем...';
  status.classList.remove('error');

  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: text
      })
    });

    if (!res.ok) throw new Error('Telegram API error');

    status.textContent = 'Спасибо! Анкета отправлена 🎄';
    form.reset();
    
    document.getElementById('allergy_details').style.display = 'none';

    setTimeout(() => {
      openModal();
    }, 500);

  } catch (err) {
    status.textContent = 'Ошибка отправки. Попробуйте ещё раз.';
    status.classList.add('error');
    console.error(err);
  } finally {
    btn.disabled = false;
  }
});

// ===== 4. Динамический фон и анимация шара =====
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const bg = document.querySelector('.bg-layer');
  const ball = document.getElementById('magicBall');

  if (bg) {
    bg.style.backgroundPosition = `center ${scrollY * 0.4}px`;
  }

  if (ball) {
    const rotation = scrollY * 0.8; 
    let scale = 1 + (scrollY / 800); 
    if (scale > 2.0) scale = 2.0;    
    ball.style.transform = `rotate(${rotation}deg) scale(${scale})`;
  }
});

// ===== 5. Управление всплывающим окном с видео =====
function openModal() {
  const modal = document.getElementById('videoModal');
  modal.classList.add('show');
  
  const vid1 = document.getElementById('video1');
  const vid2 = document.getElementById('video2');
  
  vid1.style.display = 'block';
  vid2.style.display = 'none';
  vid2.pause(); 
  
  vid1.play().catch(e => console.log('Автоплей заблокирован:', e));
}

function closeModal() {
  const modal = document.getElementById('videoModal');
  modal.classList.remove('show');
  
  const videos = modal.querySelectorAll('video');
  videos.forEach(v => v.pause());
  
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== 6. Переключение на второе видео при клике =====
function showSecondVideo() {
  const vid1 = document.getElementById('video1');
  const vid2 = document.getElementById('video2');
  
  vid1.style.display = 'none';
  vid1.pause();
  
  vid2.style.display = 'block';
  vid2.play().catch(e => console.log('Автоплей заблокирован:', e));
}
