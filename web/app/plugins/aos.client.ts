import AOS from 'aos'
import 'aos/dist/aos.css'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', () => {
    AOS.init({
      duration: 800,
      once: true, // whether animation should happen only once - while scrolling down
      offset: 0, // offset (in px) from the original trigger point
      anchorPlacement: 'top-center', // defines which position of the element regarding to window should trigger the animation
      easing: 'ease-out-cubic',
    })
  })
})
