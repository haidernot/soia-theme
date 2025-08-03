const { Liquid } = require('liquidjs');
const engine = new Liquid();

const template = `
<!DOCTYPE html>
<html lang="ar">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{{ settings.headingText }}</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <h1>{{ settings.headingText }}</h1>

  {% if settings.showSlider %}
    <div class="slider">
      {% for image in settings.sliderImages %}
        <img src="{{ image }}" alt="Slide Image" />
      {% endfor %}
    </div>
  {% endif %}

  {% if settings.showTestimonials %}
    <h2>آراء العملاء</h2>
    {% for testimonial in settings.testimonials %}
      <div class="testimonial">{{ testimonial }}</div>
    {% endfor %}
  {% endif %}
</body>
</html>
`;

const data = {
  settings: {
    headingText: "مرحباً بك في صفحة الهبوط الخاصة بك!",
    showSlider: true,
    sliderImages: [
      "https://via.placeholder.com/200x120?text=Slide+1",
      "https://via.placeholder.com/200x120?text=Slide+2",
      "https://via.placeholder.com/200x120?text=Slide+3",
    ],
    showTestimonials: true,
    testimonials: [
      "منتج رائع حقًا!",
      "خدمة ممتازة وتجربة لا تنسى.",
      "أنصح به بشدة لكل من يريد جودة عالية."
    ]
  }
};

engine
  .parseAndRender(template, data)
  .then((html) => {
    console.log(html);
  })
  .catch(console.error);
