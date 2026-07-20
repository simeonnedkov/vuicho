/* Магазин „Елена“ — интерактивност */
(function () {
  'use strict'

  document.addEventListener('DOMContentLoaded', function () {
    var header = document.querySelector('.site-header')
    var toggle = document.querySelector('.menu-toggle')
    var mobileNav = document.querySelector('.mobile-nav')
    var iconOpen = document.querySelector('.menu-toggle .icon-open')
    var iconClose = document.querySelector('.menu-toggle .icon-close')

    // Прозрачен хедър само върху hero-а на началната страница.
    var isTransparent = header && header.classList.contains('transparent')

    function applyHeaderState() {
      if (!header) return
      var scrolled = window.scrollY > 24
      if (!isTransparent) return // вътрешните страници са винаги solid
      if (scrolled) {
        header.classList.remove('transparent')
        header.classList.add('solid')
      } else {
        header.classList.add('transparent')
        header.classList.remove('solid')
      }
    }

    if (isTransparent) {
      applyHeaderState()
      window.addEventListener('scroll', applyHeaderState, { passive: true })
    }

    // Мобилно меню
    if (toggle && mobileNav) {
      toggle.addEventListener('click', function () {
        var open = mobileNav.classList.toggle('open')
        toggle.setAttribute('aria-expanded', String(open))
        if (iconOpen && iconClose) {
          iconOpen.style.display = open ? 'none' : ''
          iconClose.style.display = open ? '' : 'none'
        }
      })

      // Затваряй менюто при клик на връзка
      mobileNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileNav.classList.remove('open')
          toggle.setAttribute('aria-expanded', 'false')
          if (iconOpen && iconClose) {
            iconOpen.style.display = ''
            iconClose.style.display = 'none'
          }
        })
      })
    }

    // Автоматична година във футъра
    var yearEl = document.getElementById('year')
    if (yearEl) yearEl.textContent = String(new Date().getFullYear())

    // Контактна форма
    var form = document.getElementById('contact-form')
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault()
        var name = (form.elements.name && form.elements.name.value) || 'клиент'
        var email = (form.elements.email && form.elements.email.value) || ''
        var phone = (form.elements.phone && form.elements.phone.value) || ''
        var message = (form.elements.message && form.elements.message.value) || ''

        var subject = encodeURIComponent('Запитване от ' + name)
        var body = encodeURIComponent(
          'Име: ' + name + '\n' +
          'Е-мейл: ' + email + '\n' +
          'Телефон: ' + phone + '\n\n' +
          'Съобщение:\n' + message
        )

        var success = document.querySelector('.form-success')
        if (success) success.classList.add('show')

        window.location.href =
          'mailto:magazinelena@mail.bg?subject=' + subject + '&body=' + body
      })
    }
  })
})()
