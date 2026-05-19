import { useRef, useState } from "react";
import "./App.css";


function App() {
      const [sliderPosition, setSliderPosition] = useState(50);
  const comparisonRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const updateSliderPosition = (clientX) => {
    const element = comparisonRef.current;
    if (!element) return;

    const rect = element.getBoundingClientRect();
    const nextPosition = ((clientX - rect.left) / rect.width) * 100;
    const clampedPosition = Math.min(100, Math.max(0, nextPosition));

    setSliderPosition(clampedPosition);
  };

  const handlePointerDown = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
    updateSliderPosition(event.clientX);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;
    updateSliderPosition(event.clientX);
  };

  const handlePointerUp = (event) => {
    setIsDragging(false);

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

  };
  return (
    <>
      <header className="site-header">
        <div className="container">
          <div className="header-inner">
            <div className="logo">SaimonOff</div>

            <nav className="nav">
              <a href="#services">Услуги</a>
              <a href="#gallery">Галерея</a>
              <a href="#about">О студии</a>
              <a href="#contacts">Контакты</a>
            </nav>

          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-content" >
              <p className="hero-label">Детейлинг-студия SaimonOff</p>

              <h1>Эстетика кузова. Чистота линий. Внимание к каждой детали.</h1>

              <p className="hero-text">
                Студия ухода за автомобилем: полировка, керамика,
                химчистка и аккуратная защита экстерьера и интерьера.
              </p>

                <div className="hero-actions">
                  <a className="button" href="#booking">
                    Записаться
                  </a>

                  <a className="button button-secondary" href="#booking">
                    Рассчитать стоимость
                  </a>
                </div>
            </div>

              <div className="hero-visual">
                <div className="hero-visual-card">
                  <img
                    className="hero-image"
                    src="/images/hero.png"
                    alt="Автомобиль в детейлинг-студии SaimonOff"
                  />

                  <div className="hero-visual-overlay">
                    <p>SaimonOff</p>
                    <span>Уход за автомобилем</span>
                  </div>
                </div>
              </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="container">
            <h2>Услуги</h2>

            <div className="services-grid">
              <article className="service-card" >
                <h3>Полировка</h3>
                <p>Возвращает глубину цвета, блеск и аккуратный внешний вид кузова.</p>
              </article>

              <article className="service-card">
                <h3>Керамика</h3>
                <p>Защитное покрытие для стойкости, выразительного блеска и ухода.</p>
              </article>

              <article className="service-card">
                <h3>Химчистка</h3>
                <p>Глубокая и бережная очистка салона с вниманием к деталям.</p>
              </article>

              <article className="service-card">
                <h3>Предпродажная подготовка</h3>
                <p>Комплексная подготовка автомобиля к продаже и презентации.</p>
              </article>

              <article className="service-card">
                <h3>Антидождь</h3>
                <p>Обработка стекол для лучшей видимости и большего комфорта в дороге.</p>

              </article>
            </div>
          </div>
        </section>

        <section className="gallery" id="gallery">
          <div className="container" >
            <h2>Галерея</h2>

            <div className="comparison-card">
              <div className="comparison-preview" ref={comparisonRef}>
                <div
                  className="comparison-layer comparison-layer-left"
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                >
                  <img
                    className="comparison-image"
                    src="/images/before.jpg"
                  />
                  <div className="comparison-label comparison-label-before">До</div>
                </div>

                <div
                  className="comparison-layer comparison-layer-right"
                  style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
                >
                  <img
                    className="comparison-image"
                    src="/images/after.jpg"
                  />
                  <div className="comparison-label comparison-label-after">После</div>
                </div>
                <button
                  type="button"
                  className="comparison-handle"
                  style={{ left: `${sliderPosition}%` }}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  aria-label="Сравнение фото до и после"
                >
                  <span className="comparison-line"></span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <div className="container">
            <h2>О студии</h2>
            <p>
                SaimonOff — это более 10 лет опыта в сфере ухода за автомобилями. Спокойный, аккуратный и продуманный подход к детейлингу.
  В работе студии важны не громкие обещания, а чистый результат, внимание
  к состоянию автомобиля и уважение к деталям, которые формируют общее
  впечатление от машины.
            </p>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="container booking-grid">
            <div className="booking-copy" >
              <p className="section-kicker">Запись</p>
              <h2>Подберем уход под ваш автомобиль.</h2>
              <p>
                Оставьте заявку, и студия свяжется с вами, чтобы уточнить задачу,
                подобрать услугу и согласовать удобное время.
              </p>
            </div>

            <form className="booking-form" >
              <input type="text" placeholder="Ваше имя" />
              <input type="tel" placeholder="Телефон" />

              <select defaultValue="">
                <option value="" disabled>
                  Выберите услугу
                </option>
                <option value="polishing">Полировка</option>
                <option value="ceramics">Керамика</option>
                <option value="dry-cleaning">Химчистка</option>
                <option value="pre-sale">Предпродажная подготовка</option>
                <option value="anti-rain">Антидождь</option>
              </select>

              <textarea
                rows="5"
                placeholder="Комментарий или пожелания"
              ></textarea>

              <button className="button" type="submit">
                Записаться
              </button>
            </form>
          </div>
        </section>

        <section className="contacts" id="contacts">
          <div className="container">
            <p className="section-kicker">Контакты</p>
            <h2>Связаться со студией</h2>

            <div className="contacts-grid" >
              <a className="contact-item" href="tel:89883503399">
                <h3>Телефон</h3>
                <p>8 (999) 670 67-67</p>
              </a>

              <div className="contact-item">
                <h3>Адрес</h3>
                <p>Москва, улица Маршала Прошлякова, 14, корп. 2</p>
              </div>

              <div className="contact-item">
                <h3>График работы</h3>
                <p> 10:00 - 20:00</p>
              </div>

              <div className="contact-item">
                <h3>Мессенджеры</h3>
                <p>WhatsApp / Telegram</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>© 2026 SaimonOff. Все права защищены.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
